require('dotenv').config();
// require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Appointment = require('./models/Appointment');


const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req,res) => res.json({status:'ok'}));

app.post('/api/appointments', async (req,res) => {
  try {
    const {name,phone,service,date,time} = req.body;
    if (![name,phone,service,date,time].every(v => typeof v === 'string' && v.trim())) {
      return res.status(400).json({message:'Please complete every field.'});
    }
    const appointment = await Appointment.create({name:name.trim(),phone:phone.trim(),service,date,time});
    res.status(201).json({message:'Appointment created', appointment});
  } catch (err) {
    res.status(500).json({message:'Could not save appointment.'});
  }
});

app.get('/api/appointments', async (_req,res) => {
  try { res.json(await Appointment.find().sort({createdAt:-1})); }
  catch { res.status(500).json({message:'Could not load appointments.'}); }
});

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log(`API running on port ${port}`)))
  .catch(err => { console.error('MongoDB connection failed:',err.message); process.exit(1); });
