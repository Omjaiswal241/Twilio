const express =require('express');
const dotenv=require('dotenv');
const twilio=require('twilio')
const app=express();


// Set the views directory explicitly
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');

dotenv.config();

app.use(express.json());
app.use(express.urlencoded({extended: true}));


const accountSid=process.env.TWILIO_ACCOUNT_SID;
const authToken=process.env.TWILIO_AUTH_TOKEN;
const client=new twilio(accountSid,authToken)

app.post('/send-sms',async (req,res)=>{
    const { to } = req.body;
    // Predefined message
    const message = '🚨 ALERT: Rockfall risk detected in Tunnel. Move to nearest safe zone now.';
    try {
        const result = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: to
        });
        res.status(200).json({
            sid: result.sid,
            message: 'SMS sent successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to send SMS',
            error: error.message
        });
    }
})

app.get('/',(req,res)=>{
    res.render('smspage');
})

app.listen(3000,()=>console.log('Server running on port 3000'));