const Pet = require("../models/pet.js");
const express = require("express");
const router = express.Router(); // attach multiple routes

// CREATE POST /pets
router.post("/", async (req, res) => {
  try {
    // create a new pet
    const newPet = await Pet.create(req.body); // take json from the request and make a new pet

    // respond with json
    res.status(201).json(newPet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ - GET /pets
router.get("/", async (req, res) => {
  try {
    // Find all pets
    const foundPets = await Pet.find(); // find all the pets

    // respond with json
    res.status(201).json(foundPets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ (SHOW) - GET /pets/:petId
// route needs a :petId
router.get("/:petId", async (req, res) => {
  try {
    // Find a pet using it's ID
    const foundPet = await Pet.findById(req.params.petId); // use req.params to find a pet by ID

    if (!foundPet) {
      // if no pet was found using that petId param, throw error
      res.status(404);
      throw new Error("Pet not found");
    }

    // respond with json
    res.status(200).json(foundPet);
  } catch (error) {
    if (res.status === 404) {
      res.json({ error: error.message }); // Catch the "thrown" (line 41) not found error
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// DELETE - DELETE /pets/:petId
router.delete("/:petId", async (req, res) => {
  try {
    // find a pet and delete it using its ID
    const foundPet = await Pet.findByIdAndDelete(req.params.petId); // use req.params to delete a pet
    console.log(foundPet)

    if (!foundPet) {
      res.status(404);
      throw new Error("Pet not found");
    }

    res.status(200).json(foundPet)
  } catch (error) {
    if (res.status === 404) {
      res.json({ error: error.message }); // Catch the "thrown" (line 41) not found error
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

//  UPDATE - PUT /pets/:petId
router.put("/:petId", async (req, res) => {
  try {
    delete req.body._id
    // Find a pet using it's ID
    const updatedPet = await Pet.findByIdAndUpdate(req.params.petId, req.body, { new: true }); // use req.params to find a pet by ID and update it
    // add an object of new: true so that when we send back that pet, it's updated with the new values

    if (!updatedPet) {
      // if no pet was found using that petId param, throw error
      res.status(404);
      throw new Error("Pet not found");
    }

    // respond with json
    res.status(200).json(updatedPet);
  } catch (error) {
    if (res.status === 404) {
      res.json({ error: error.message }); // Catch the "thrown" (line 41) not found error
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});



module.exports = router;
