import { prisma } from "@/prisma/prisma";
import { NextResponse } from "next/server";
import { Payment } from "../../types";

export async function GET() {
  const tst1 = await prisma.account.update({
    where: {
      id: "test1",
    },
    data: {
      balance: {
        increment: 100,
      },
    },
  });
  const tst2 = await prisma.account.update({
    where: {
      id: "test2",
    },
    data: {
      balance: {
        decrement: 100,
      },
    },
  });
  const tx = await prisma.transaction.create({
    data: {
      amount: 100,
      senderId: tst2.id,
      receiverId: tst1.id,
      status: "Completed",
    },
  });
  return NextResponse.json<Payment>({
    receiver: tst1.holdername,
    sender: tst2.holdername,
    amount: 100,
    transactionId: tx.id,
    status: "Completed",
  });
}
