import { NextRequest, NextResponse } from "next/server";
import {prisma} from "../../../../prisma/prisma";
import bcrypt from "bcrypt";

export async function POST(request: NextRequest) {
  try {
    const { username, password, payment } = await request.json();

    const user = await prisma.credentials.findUnique({
      where: {
        username,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          message: "Invalid username or password.",
        },
        {
          status: 401,
        }
      );
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return NextResponse.json(
        {
          message: "Invalid username or password.",
        },
        {
          status: 401,
        }
      );
    }
    console.log(user.accountId, user.username, payment)
    return NextResponse.json(
      {
        message: "Login successful.",
        accountId: user.accountId,
        username: user.username,
        payment: payment
      },
      {
        status: 200,
      }
    );
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}