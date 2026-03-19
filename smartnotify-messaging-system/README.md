# SmartNotify – Multi-Channel Messaging System

## Overview
SmartNotify is a web application designed to simulate sending messages through multiple communication channels, including WhatsApp, SMS, and Email, with automatic failover capabilities. The application provides a clean and modern user interface, allowing users to send messages and view real-time status logs of the messaging attempts.

## Features
- **Multi-Channel Messaging**: Attempts to send messages via WhatsApp, falls back to SMS if it fails, and finally resorts to Email, which always succeeds.
- **Real-Time Status Logs**: Displays the status of each messaging attempt, indicating success or failure.
- **Responsive Design**: The application is designed to be mobile-friendly and looks great on both desktop and mobile devices.
- **User-Friendly Interface**: A centered card layout with clear typography and button hover effects.

## Technologies Used
- **React.js**: For building the user interface.
- **Tailwind CSS**: For styling and responsive design.
- **JavaScript**: For the application logic and state management.

## Installation
To get started with SmartNotify, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd smartnotify-messaging-system
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Usage
- Click the **"Send Message"** button to initiate the messaging process.
- The application will attempt to send the message via WhatsApp first, then SMS, and finally Email if the previous attempts fail.
- View the status logs to see the results of each messaging attempt.

## Contributing
Contributions are welcome! If you have suggestions for improvements or new features, feel free to open an issue or submit a pull request.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.