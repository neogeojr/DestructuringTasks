/* Task 1: Track Animal Sightings */
function animalSightings(...animals) {
	console.log(`Animals sighted: ${animals}`);
}

/* Task 2: Merge Habitat Areas */
const forestHabitats = ["Forest A", "Forest B"];
const savannahHabitats = ["Savannah C", "Savannah D"];
const mergedHabitats = [...forestHabitats, ...savannahHabitats]
console.log(`Merged Habitats: ${mergedHabitats}`);

/* Task 3: Update Conservation Status */
const rhinoStatus = {
	population: 500,
	status: "Endangered"
};
const currentRhinoStatus = {...rhinoStatus, population: 1000, habitat: 'plains' }
console.log(`Current Rihno Status:`, currentRhinoStatus);

/* Task 4: Catalog Genetic Diversity */
const lionProfile = {
	name: "Leo",
	age: 5,
	species: "Lion"
};
lionGeneticProfile = {...lionProfile, genetics: "rare"}
console.log(`Lion Profile`, lionProfile);
console.log(`Lion Genetic Profile`, lionGeneticProfile);

/*
 * Observations: Changes to the top level of either object will not affet the other.
 * TODO: Copies of an object using the spread operator share the same data for the inner/lower levels
 *       ; however the top/first level is unique to each object. So changes to the top level does not affect the other object.
 * 		 Deep copies completely break relationships between objects. This only has one level, so the copy is unique.
 */

/* Task 5: Analyze Ecosystem Health */
const ecosystemHealth = {
	waterQuality: "Good",
	foodSupply: {
		herbivores: "Abundant",
		carnivores: "Sufficient"
	}
};

const ecosystemHealth2 = {...ecosystemHealth , foodSupply : {...ecosystemHealth.foodSupply, ominvores: "Adequate" }} ;
//ecosystemHealth.foodSupply.omnivores = "adequate"
console.log(`ecosystemHealth`, ecosystemHealth);
console.log(`ecosystemHealth2`, ecosystemHealth2);

 /* Observations: Changes to either level will not affect the other.
 * TODO: Making a copy of the object this way, creates both levels (the top and nested) as top levels
 		, so changes made to either level will NOT affect the other object. 


 */
