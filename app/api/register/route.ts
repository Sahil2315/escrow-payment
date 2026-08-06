import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "../../../prisma/prisma";

export async function POST(req: NextRequest) {
  try {
    const { accountId, username, password } = await req.json();

    const existingUsername = await prisma.credentials.findUnique({
      where: {
        username,
      },
    });

    if (existingUsername) {
      return NextResponse.json(
        { message: "Username already exists." },
        { status: 409 },
      );
    }

    const account = await prisma.account.findUnique({
      where: {
        id: accountId,
      },
    });

    if (!account) {
      return NextResponse.json(
        { message: "Account does not exist." },
        { status: 404 },
      );
    }

    const hash = await bcrypt.hash(password, 10);

    const credentials = await prisma.credentials.create({
      data: {
        username,
        password: hash,
        account: {
          connect: {
            id: accountId,
          },
        },
      },
    });

    return NextResponse.json(credentials, { status: 201 });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
