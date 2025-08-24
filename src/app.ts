import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { json, urlencoded } from 'body-parser';

const app = express();

app.use(helmet());
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

// Define routes
// app.use('/api/auth', authRouter);
// app.use('/api/projects', projectsRouter);

export default app;