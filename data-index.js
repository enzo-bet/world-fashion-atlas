// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  clothes: { n: "Clothes and garments", count: 335, min: 15, person: 0, f: ["Made of", "Worn on"] },
  shoes: { n: "Shoes and hats", count: 332, min: 8, person: 0, f: ["Made of"] },
  accessory: { n: "Jewellery, bags and accessories", count: 399, min: 8, person: 0, f: ["Made of"] },
  folk: { n: "Traditional dress", count: 107, min: 5, person: 0, f: ["People"] },
  textile: { n: "Fabrics and textiles", count: 188, min: 10, person: 0, f: ["Made of"] },
  hair: { n: "Hairstyles", count: 76, min: 5, person: 0, f: [] },
  style: { n: "Fashion styles and subcultures", count: 128, min: 6, person: 0, f: ["Music"] },
  house: { n: "Fashion houses and labels", count: 58, min: 10, person: 0, f: ["Founded by", "Headquarters", "Owner"] },
  beauty: { n: "Perfumes, cosmetics and beauty brands", count: 132, min: 6, person: 0, f: ["Made by"] },
  event: { n: "Fashion weeks and shows", count: 8, min: 3, person: 0, f: ["Place"] },
  designer: { n: "Fashion designers", count: 308, min: 15, person: 1, f: ["Known for", "Awards"] },
  model: { n: "Models", count: 761, min: 35, person: 1, f: ["Known for", "Awards"] },
  photog: { n: "Fashion photographers", count: 62, min: 10, person: 1, f: ["Known for", "Awards"] }
};
