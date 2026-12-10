import { FastifyInstance } from 'fastify';
import { sendOtpHandler, verifyOtpHandler, googleAuthHandler, appleAuthHandler, logoutHandler } from '../controllers/auth.controller.js';

export async function authRoutes(fastify: FastifyInstance) {
  fastify.post('/send-otp', sendOtpHandler);
  fastify.post('/verify-otp', verifyOtpHandler);
  fastify.post('/google', googleAuthHandler);
  fastify.post('/apple', appleAuthHandler);
  fastify.post('/logout', logoutHandler);
}
