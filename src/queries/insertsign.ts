import { db } from "../db";
import { NewSign, guestbookTable } from "../db/schema";

export async function createSign(data: NewSign) {
    await db.insert(guestbookTable).values(data);
}