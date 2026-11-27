//Connection file to mongo db
import mongoose from "mongoose";
import colors from "colors";

const connectDB = async () => {
  try {
    const host = "127.0.0.1";
    const port = 27017;
    const nameDB = "consultaInfJuv";
    const conn = await mongoose.connect(`mongodb://${host}:${port}/${nameDB}`, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline);
  } catch (error) {
    console.error(`Error: ${error.message}`.red.bold);
    process.exit();
  }
};

export const disconnectDB = async () => {
  mongoose.connection.close();
};

export default connectDB;
