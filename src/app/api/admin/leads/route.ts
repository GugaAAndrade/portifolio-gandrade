import { NextResponse } from "next/server";

import { isValidLeadDoc } from "@/lib/admin/filters";
import { withAdmin } from "@/lib/admin/route";

export async function GET() {
  return withAdmin(async (db) => {
    const snap = await db
      .collection("leads")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();
    return NextResponse.json(
      snap.docs
        .filter((doc) => isValidLeadDoc(doc.data()))
        .map((doc) => {
          const { name, email, message, createdAt, read, archived } =
            doc.data();
          return {
            id: doc.id,
            name,
            email,
            message,
            createdAt,
            read: Boolean(read),
            archived: Boolean(archived),
          };
        }),
    );
  });
}
