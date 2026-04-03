import bcrypt from "bcrypt";

const hashed = "$2a$10$zPJUgph5JbKjNuTWitJ.6O7Wuwg5kKMkRFUg2jv2YAW.Z0Jmkp/ji";

const password = "123456";

bcrypt.compare(password, hashed)
  .then(result => {
    console.log("Match:", result);
  })
  .catch(err => {
    console.error(err);3
  });