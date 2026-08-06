import { prisma } from "@/prisma/prisma";
import { NextRequest, NextResponse } from "next/server";
import { Payment } from "../../types";
import { springAPI } from "@/app/API";

export async function POST(req: NextRequest) {
  const body = await req.json();
  console.log(body);
  const receiver = await prisma.account.update({
    where: {
      id: body.receiverId,
    },
    data: {
      balance: {
        increment: body.amount,
      },
    },
  });
  const sender = await prisma.account.update({
    where: {
      id: body.senderId,
    },
    data: {
      balance: {
        decrement: body.amount,
      },
    },
  });
  const tx = await prisma.transaction.create({
    data: {
      amount: body.amount,
      senderId: sender.id,
      receiverId: receiver.id,
      status: "Completed",
    },
  });
  if(body.offerId){
    try {
      const createContract = await fetch(springAPI + "/contract", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${body.token}`,
        },
        body: JSON.stringify({
          offerId: body.offerId,
        }),
      });
      let resp = await createContract.json();
      console.log(resp);
    } catch (e) {
      console.error(e);
    }
  }
  if(body.contractId){
    try {
      const completedProject = await fetch(springAPI + "/project", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${body.token}`,
        },
        body: JSON.stringify({
          contractId: body.contractId,
        }),
      });
      let resp = await completedProject.json();
      console.log(resp);
    } catch (e) {
      console.error(e);
    }
  }

  return NextResponse.json<Payment>({
    receiver: receiver.holdername,
    sender: sender.holdername,
    amount: body.amount,
    transactionId: tx.id,
    status: "Completed",
  });
}
