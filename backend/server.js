const express=require('express')
const app=express()
require('dotenv').config()
const dns=require('node:dns')
const mongoose=require('mongoose')

async function connectDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB connected')
    } catch (error) {
        if (error.code === 'ECONNREFUSED' && dns.getServers().includes('127.0.0.1')) {
            dns.setServers(['1.1.1.1', '8.8.8.8'])
            try {
                await mongoose.connect(process.env.MONGO_URI)
                console.log('MongoDB connected')
                return
            } catch (retryError) {
                console.log(retryError)
                return
            }
        }
        console.log(error)
    }
}

connectDatabase()

app.get('/', (req, res) => {
    res.send("Get api working")
})

app.get('/api', (req, res) => {
    res.send('Hello from the bacakend')
})

app.listen(3000,() => {
    console.log('server is running on port 3000')
})