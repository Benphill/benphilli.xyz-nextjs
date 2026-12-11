import { eq } from "drizzle-orm";
import { db } from "../db";
import { SelectSign, guestbookTable } from "../db/schema";

export async function getSignsById(id: SelectSign['id']): Promise<
    Array<{
        id: number;
        name: string;
        text: string;
    }>
> {
    return db.select().from(guestbookTable).where(eq(guestbookTable.id, id));
}

export async function getAllSigns(){
    return db.select().from(guestbookTable).orderBy(guestbookTable.id);
}