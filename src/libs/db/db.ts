import { MongoClient } from 'mongodb'

async function connect() {
  const uri = process.env.MONGO_URI

  if (!uri) {
    throw new Error('MONGO_URI environment variable is not set')
  }

  const client = new MongoClient(uri)
  await client.connect()

  return client.db('kcr-db')
}

export { connect }
