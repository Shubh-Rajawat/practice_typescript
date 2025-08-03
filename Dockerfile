# syntax=docker/dockerfile:1

# Comments are provided throughout this file to help you get started.
# If you need more help, visit the Dockerfile reference guide at
# https://docs.docker.com/go/dockerfile-reference/

# Want to help us make this template better? Share your feedback here: https://forms.gle/ybq9Krt8jtBL3iCk7

# syntax=docker/dockerfile:1

ARG NODE_VERSION=20.14.0

FROM node:${NODE_VERSION}-alpine

# Accept build-time environment variables
ARG VITE_NODE_ENV
ARG VITE_APP_NAME
ARG VITE_CLIENT
ARG VITE_DEVELOPMENT_API
ARG VITE_API_KEY
ARG VITE_API_SECRET_KEY
ARG VITE_TEST_API


ENV VITE_NODE_ENV=$VITE_NODE_ENV
ENV VITE_APP_NAME=$VITE_APP_NAME
ENV VITE_CLIENT=$VITE_CLIENT
ENV VITE_DEVELOPMENT_API=$VITE_DEVELOPMENT_API
ENV VITE_API_KEY=$VITE_API_KEY
ENV VITE_API_SECRET_KEY=$VITE_API_SECRET_KEY
ENV VITE_TEST_API=$VITE_TEST_API

# Create app directory and ensure the node user owns it
RUN mkdir -p /home/node/app && chown -R node:node /home/node/app

WORKDIR /home/node/app

# Copy package.json and package-lock.json, then set ownership for the node user
COPY package*.json ./
RUN chown node:node package*.json

# Switch to non-root user
USER node

# Install dependencies
RUN npm install

# Copy the rest of the application code and set ownership for node user
COPY --chown=node:node . .

# Expose the port for the app
EXPOSE 5173

# Start the app in development mode
CMD npm run dev