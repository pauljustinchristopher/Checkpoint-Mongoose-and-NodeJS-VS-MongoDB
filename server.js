const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Person = require("./models/Person");

dotenv.config({ path: "./config/.env" });

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.log("❌ DB connection error:", err));

/* ===============================
   🌟 CRUD OPERATIONS WITH MONGOOSE
   =============================== */

// Create and Save a Record
const createPerson = () => {
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["Pizza", "Pasta"],
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person saved:", data);
  });
};
// createPerson();

// Create Many Records
const createManyPeople = (arrayOfPeople) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    console.log("✅ People created:", people);
  });
};
// createManyPeople([{ name: "Mary", age: 30, favoriteFoods: ["Burrito"] }, { name: "Alex", age: 20, favoriteFoods: ["Burger"] }]);

// Find by Name
const findByName = (personName) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found by name:", data);
  });
};
// findByName("Mary");

// Find One by Favorite Food
const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found one by food:", data);
  });
};
// findOneByFood("Burrito");

// Find by ID
const findById = (personId) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found by ID:", data);
  });
};
// findById("replace_with_id");

// Update (Find, Edit, Save)
const updateFavoriteFood = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);

    person.favoriteFoods.push("Hamburger"); // Add new food
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated person:", updatedPerson);
    });
  });
};
// updateFavoriteFood("replace_with_id");

// Update with findOneAndUpdate
const updateAge = (personName) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }, // return updated doc
    (err, updatedDoc) => {
      if (err) return console.error(err);
      console.log("✅ Age updated:", updatedDoc);
    }
  );
};
// updateAge("Alex");

// Delete One by ID
const deleteById = (personId) => {
  Person.findByIdAndRemove(personId, (err, deletedDoc) => {
    if (err) return console.error(err);
    console.log("✅ Deleted person:", deletedDoc);
  });
};
// deleteById("replace_with_id");

// Delete Many by Name
const deleteManyMarys = () => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("✅ Delete many result:", result);
  });
};
// deleteManyMarys();

// Chain Query Helpers
const chainQuery = () => {
  Person.find({ favoriteFoods: "Burrito" })
    .sort("name") // sort by name
    .limit(2) // limit results
    .select("-age") // exclude age
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("✅ Chain query result:", data);
    });
};
// chainQuery();
