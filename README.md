![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-20+-green)
![WebSocket](https://img.shields.io/badge/WebSocket-Real--Time-orange)
![License](https://img.shields.io/badge/license-MIT-purple)
# Laptop-Remote

# 💻 Laptop Remote

A production-minded remote laptop locking system built using HTML, CSS, JavaScript, Node.js and WebSockets.

The project allows a phone to securely send a lock command to a Windows laptop through a relay server while demonstrating real-world software engineering concepts such as state machines, dispatchers, validation, reconnection logic, and separation of concerns.

---

## ✨ Features

- 🔒 Remotely lock a Windows laptop
- 📡 Real-time communication using WebSockets
- 🔄 Automatic reconnection
- ⏳ Timeout detection
- 💻 Laptop online/offline detection
- 📊 State-driven UI
- 🧩 Dispatcher-based message routing
- 🛡️ Packet validation
- 🏗️ Clean project architecture

---

## WHAT I LEARNED FROM THIS PROJECT

- Browser event loop ✅
- Callbacks ✅
- WebSockets ✅
- Express ✅
- Node.js ✅
- Child Process ✅
- TCP concepts ✅
- Dispatcher ✅
- State Machine ✅
- Heartbeats ✅
- Middleware ✅
- Validation ✅
- Project Structure ✅
- Authentication ✅
- UI Architecture ✅

## Protocol

### REGISTER

Registers a client as a PHONE or LAPTOP.

### LOCK

Requests the laptop to lock.

### RESULT

Returns the execution result.

### STATUS

Reports laptop availability.

### HEARTBEAT

Keeps the relay informed that the laptop is still alive.


## Getting Started

Install dependencies

```bash
npm install
```

Start the relay

```bash
node relay.js
```

Start the laptop agent

```bash
node laptop.js
```

Start the web server

```bash
node server.js
```

```bash
change the ip address according to your device
```

Open the browser

```
http://localhost:3000
```


## Engineering Principles

This project was intentionally built using an architecture-first approach.

Some of the principles followed during development:

- One responsibility per component.
- Never lie to the user.
- State owns reality.
- UI reflects state.
- History is not state.
- Validate before dispatch.
- Build only what today's requirements demand.
- Separate state from data.
- Prefer readability over cleverness.


## Roadmap

- [ ] Live battery monitoring
- [ ] Screenshot support
- [ ] Clipboard synchronization
- [ ] File transfer
- [ ] Remote shutdown
- [ ] Multi-device support
- [ ] Authentication tokens