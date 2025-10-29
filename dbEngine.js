import { EventEmitter } from "events";
import { close, open, readdir, readFile, writeFile } from "fs";
import { createHmac } from "crypto";
export class Database extends EventEmitter {
  constructor(_name, uid, schema) {
    super();
    this.on("connect", (name, uid) => {
      console.log(`success✅::: connected to database`);
    });

    this.uid = createHmac("sha256", "secret")
      .update(new Date().toLocaleString())
      .digest("hex");
    this.name = _name;
    this.structure = {
      collections: [],
      uid: this.uid,
    };
  }

  createDB(name) {
    open("pool.json", "wx", (err, fd) => {
      if (err) {
        if (err.code === "EEXIST") {
          readFile("pool.json", { encoding: "utf-8" }, (err, chunk) => {
            if (err) throw err;
            const pool = JSON.parse(chunk);
            const db = pool.find((log) => log.name == name);
            if (db) {
              console.log("Database exist in the log, start server to use it");
            } else {
              pool.push({ name, structure: this.structure });
              writeFile(
                "pool.json",
                JSON.stringify(pool),
                { encoding: "utf-8" },
                (err) => {
                  if (err) throw err;
                  console.log(`New database Created ✅`);
                }
              );
            }
          });
        }
      } else {
        try {
          writeFile(
            "pool.json",
            JSON.stringify([{ name, structure: this.structure }]),
            { encoding: "utf-8" },
            (err) => {
              if (err) throw err;
              console.log(`New database Created ✅`);
            }
          );
        } finally {
          close(fd, (err) => {
            if (err) throw err;
            // console.log("File closed");
          });
        }
      }
    });
  }

  createCollection(dbname, colname) {
    readdir(".", { encoding: "utf-8" }, (err, files) => {
      if (!err) {
        if (files.includes("pool.json")) {
          readFile("pool.json", { encoding: "utf-8" }, (err, chunk) => {
            if (err) throw err;
            const logs = JSON.parse(chunk);
            const db = logs.find((log) => log.name == dbname);
            let newCollection = { name: col, docs: [] };
            if (!db) return console.log("ERR::No database of such!");
            const col = db.collections.find((cl) => cl.name == colname);
            if (col) return console.log("ERR:: Collection already exist");
            db.collections.push(newCollection);
            const dbIndex = logs.findIndex((db) => db.name === dbname);
            logs.splice(dbIndex, 1, db);
            writeFile(
              "pool.json",
              JSON.stringify(logs),
              { encoding: "utf-8" },
              (err) => {
                if (err) throw err;
                console.log("Collection created to the db ", dbname);
              }
            );
          });
        }
      }
      // throw err;
    });
  }

  insertOne(db, colname, data) {
    readdir(".", { encoding: "utf-8" }, (err, files) => {
      if (err) throw err;
      if (files.includes("pool.json")) {
        readFile("pool.json", { encoding: "utf-8" }, (err, chunk) => {
          if (err) throw err;
          const logs = JSON.parse(chunk);
          const DB = logs.find((db_) => db_.name === db);
          if (!DB) return console.log("No Database found");
          const collections = DB.collections;
          const colRef = collections.find((col) => col.name == colname);
          if (!colRef) return console.log("No such collection");
          colRef.docs.push(data);
          const col_Index = collections.findIndex(
            (col) => col.name === colname
          );
          DB.collections.splice(col_Index, 1, colRef);
          logs.splice(
            logs.findIndex((db) => db.name == db),
            1,
            DB
          );
          writeFile(
            "pool.json",
            JSON.stringify(logs),
            { encoding: "utf-8" },
            (err) => {
              if (err) throw err;
              console.log(
                `new data inserted into the ${colname} in database ${db}`
              );
            }
          );
        });
      } else {
        console.log("No Database pool found");
      }
    });
  }

  readCollection(db, colname) {
    readdir(".", { encoding: "utf-8" }, (err, files) => {
      if (!err) {
        if (files.includes("pool.json")) {
          readFile("pool.json", { encoding: "utf-8" }, (err, chunk) => {
            if (err) throw err;
            const logs = JSON.parse(chunk);
            const DB = logs.find((log) => log.name == db);
            if (!DB) return console.log("Can't find the specified Database");
            const collections = DB.collections;
            const colRef = collections.find((col) => col.name === colname);
            if (!colRef) return console.table(["No collection found"]);
            console.table([...colRef.docs]);
          });
        } else {
          console.log("no database created");
        }
        return;
      }
      throw err;
    });
  }
  deleteCollection() {}
}

const db = new Database();
// db.readCollection("Etherbill", "pool");

