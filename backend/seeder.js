const mongoose = require('mongoose')
const dotenv = require('dotenv').config()
const fs = require('fs')
const path = require('path')
const colors = require('colors')
const bcrypt = require('bcryptjs')
const User = require('./models/userModal')
const Request = require('./models/requestModal')
const Transaction = require('./models/transactionModal')

const connectDB = require('./config/db')

connectDB()

// READ JSON FILE
const users = JSON.parse(
  fs.readFileSync(`${path.resolve()}/data/users.json`, 'utf-8')
)


// IMPORT DATA
const importData = async () => {
  try {
    const userCount = await User.countDocuments()

    if (userCount > 0) {
      console.log('⚠️ Users already exist. No data inserted.'.yellow.inverse)
      process.exit()
    }

    // HASH PASSWORDS INSIDE FUNCTION (NO TOP-LEVEL AWAIT)
    const usersWithPassword = await Promise.all(
      users.map(async user => ({
        ...user,
        password: await bcrypt.hash(
          user.isAdmin
            ? process.env.ADMIN_PASSWORD
            : process.env.USER_PASSWORD,
          10
        )
      }))
    )

    await User.insertMany(usersWithPassword)
    console.log('✅ Data Imported Successfully!'.green.inverse)
    process.exit()
  } catch (error) {
    console.error(error.message.red.inverse)
    process.exit(1)
  }
}


// DESTROY DATA
const destroyData = async () => {
  try {
    await Request.deleteMany()
    await Transaction.deleteMany()
    console.log('🗑️ Data Destroyed!'.red.inverse)
    process.exit()
  } catch (error) {
    console.error(`${error}`.red.inverse)
    process.exit(1)
  }
}

// CLI ARGUMENTS
if (process.argv[2] === '-d') {
  destroyData()
} else {
  importData()
}
