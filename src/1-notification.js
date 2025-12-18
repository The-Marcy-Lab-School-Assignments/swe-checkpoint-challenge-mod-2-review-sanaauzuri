// Problem 1: Inheritance and Polymorphism - Notification System
// Implement your Notification, EmailNotification, and PushNotification classes below

class Notification {
    constructor(recipient, message) {
        this.recipient = recipient
        this.message = message
        this.timestamp = new Date()
    }
    send() {
        return `Sending notification to ${this.recipient}: ${this.message}`
    }
    getFormattedTimestamp() {
        const date = this.timestamp
        const MM = date.getMonth() + 1
        const DD = date.getDate()
        const YYYY = date.getFullYear()
        return `${MM}/${DD}/${YYYY}`
    }
}

const notification = new Notification("user@example.com", "Hello!");
console.log(notification.recipient); // "user@example.com"
console.log(notification.message); // "Hello!"
console.log(notification.timestamp); // Date object
console.log(notification.send()); // "Sending notification to user@example.com: Hello!"
console.log(notification.getFormattedTimestamp()); // "03/15/2024" (depends on current date)

class EmailNotification extends Notification {
    constructor(recipient, message, subject) {
        super(recipient, message)
        this.subject = subject
    }
    send() {
        return `${super.send()} Sending email to ${this.recipient} with subject ${this.subject}: ${this.message}`
    }
}
const email = new EmailNotification("user@example.com", "Your order has shipped!", "Order Update");
console.log(email);
// EmailNotification { recipient: "user@example.com", message: "Your order has shipped!", timestamp: Date, subject: "Order Update" }
console.log(email.send()); // "Sending email to user@example.com with subject 'Order Update': Your order has shipped!"
console.log(email.getFormattedTimestamp()); // Uses inherited method

class PushNotification extends Notification {
    constructor(recipient, message, appName, badge) {
        super(recipient, message)
        this.appName = appName
        this.badge = badge
    }
    send() {
        return `Sending push from ${this.appName} to ${this.recipient}: ${this.message} (Badge: ${this.badge})`
    }
}

const test = () => {

}

module.exports = { Notification, EmailNotification, PushNotification };
