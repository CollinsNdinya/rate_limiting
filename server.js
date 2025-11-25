import express from 'express'
import rateLimit from 'express-rate-limit'
import route from './routes/route.js'


const port = process.env.PORT


const app = express()

app.use(express.json())

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 5, // Limit each IP to 5 requests per `window` (here, per 15 minutes).
	message: `Too many requests, please try again after 15 minutes.`,
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})


app.use(limiter)


app.use("/api/user", route)


app.listen(port, ()=> console.log(`Server running on port ${port}`))