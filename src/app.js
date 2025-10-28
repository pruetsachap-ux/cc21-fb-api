import express from 'express'
import authRoute from '../src/routes/auth.route.js'
import errorMiddleware from './middlewares/error.middleware.js'
import notFoundMiddleware from './middlewares/notFound.middleware.js'

const app = express()
app.use(express.json())

// app.use('/api/auth/login', (req,res) => {res.send (req.body.identity)})
app.use('/api/auth', authRoute)
app.use('/api/post', (req,res) => {res.send ('post service')})
app.use('/api/comment', (req,res) => {res.send ('comment service')})
app.use('/api/like', (req,res) => {res.send ('like service')})

// app.use((req,res) => {
//     res.status(404).json({msg: 'Path not found'})
// })

// app.use((err, req,res,next) => {
//     console.log('in order of error')
//     console.log(err)
//     res.status(500).json({error: err.message})
// })

app.use(notFoundMiddleware)

app.use(errorMiddleware)

export default app