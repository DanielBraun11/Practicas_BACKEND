import { Db, MongoClient } from "mongodb";


let client: MongoClient;
let dB: Db;
const dbName = "TiendaOnlineP3";

export const connectMongoDB = async (): Promise<void> => {
  try {
    const mongoUrl = `mongodb+srv://${process.env.USER_MONGO}:${process.env.USER_PASSWORD}@${process.env.MONGO_CLUSTER}.ocdeybu.mongodb.net/?appName=${process.env.MONGO_APP_NAME}`;
                  // mongodb+srv://danielbraunsandino_db_user:<db_password>@cluster11.ocdeybu.mongodb.net/?appName=Cluster11
    client = new MongoClient(mongoUrl);
    await client.connect();
    dB = client.db(dbName);
    console.log("Connected to mongodb at db " + dbName);
  } catch (error) {
    console.log("Error mongo: ", error);
  }
};

export const getDb = ():Db => dB;