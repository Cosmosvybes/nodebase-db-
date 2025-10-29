import { EventEmitter } from "events";
import app from "./server.js";
import { writeFile } from "fs";
import { Database } from "./dbEngine.js";

export class Factory extends EventEmitter {
  constructor() {
    super();
    // this.db = new Database();
  }

  async signin() {
    const email = "alfredchrisayo@gmail.com";
    try {
      const response = await fetch(`http://localhost:8080/api/`, {
        method: "GET",
        headers: { "Content-Type": "Application/json" },
        // body: JSON.stringify({ email, password: "password" }),
      });
      // let result_ = await response.json();
      console.log(response.ok);
    } catch (error) {
      console.log(error);
    }
  }

  signout() {}

  async run(port) {
    app.listen(port, (err) => {
      if (err) throw err;
      setTimeout(async () => {
        return await this.signin();
      }, 4000);
      console.log(`Server running on port ${port}`);
    });
  }
}

const factory = new Factory();
factory.run(8080);
