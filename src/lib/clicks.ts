import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number };

// 개발 서버가 코드를 다시 불러와도 연결을 재사용합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: Promise<MongoClient>;
};

async function getCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다.");

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  })
    .connect()
    .catch((error) => {
      globalForMongo.mongoClient = undefined;
      throw error;
    });

  const client = await globalForMongo.mongoClient;
  return client.db("linknamu").collection<ClickDoc>("clicks");
}

export async function getClickCounts(): Promise<Record<string, number>> {
  const collection = await getCollection();
  const docs = await collection.find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

export async function addClick(id: string): Promise<number> {
  const collection = await getCollection();
  const doc = await collection.findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc!.count;
}
