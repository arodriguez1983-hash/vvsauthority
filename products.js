/* VVS Authority product catalog.
 * The marquise diamond and the 1 CT GRA round moissanite have live PayPal checkouts and official prices.
 * Items with a whatnotTitle and no paypalLink are official Buy It Now stones sold on Whatnot.
 * Their buttons go to Whatnot and they are not added to the site cart until a paypalLink is set.
 * Items with contactToBuy: true have an official listed price but no PayPal link yet — buyers should message us on Whatnot or TikTok to purchase.
 * Other prices marked EXAMPLE PRICE are display-only placeholders, not checkout amounts.
 * Items with messageForPrice: true have no listed price — buyers should message us on Whatnot or TikTok.
 */
const PRODUCTS = [
  {
    id: "marquise-131",
    name: "1.31 CT Marquise Lab Diamond",
    category: "diamonds",
    price: 1895, // Official PayPal checkout amount (USD 1895.00)
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
    description: "1.31 Carat Lab Diamond, Marquise Cut, IGI Certified",
    paypalLink: "https://www.paypal.com/ncp/payment/DZG7BAA653M3W",
    placeholder: false,
    featured: true
  },
  {
    id: "moissanite-round-1ct-gra",
    name: "1 CT Round Moissanite - GRA Certified",
    category: "moissanite",
    price: 25, // Official PayPal checkout amount (USD 25.00)
    image: "assets/images/moissanite-1ct-round-1.jpg",
    imageAlt: "1 carat round GRA-certified moissanite held on a fingertip",
    images: [
      { src: "assets/images/moissanite-1ct-round-1.jpg", alt: "1 carat round GRA-certified moissanite held on a fingertip" },
      { src: "assets/images/moissanite-1ct-round-2.jpg", alt: "GRA moissanite report and certificate card with round stones in a tray" },
      { src: "assets/images/moissanite-1ct-round-3.jpg", alt: "Six round GRA-certified moissanites displayed on a hand" }
    ],
    description: "1 carat round brilliant moissanite, GRA certified.",
    paypalLink: "https://www.paypal.com/ncp/payment/THNC5RMGHLMVN",
    placeholder: false,
    featured: true
  },
  {
    id: "oval-150",
    name: "1.50 CT Oval Lab Diamond",
    category: "diamonds",
    price: 1650, // EXAMPLE PRICE — not a live checkout amount
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85",
    description: "Elongated oval lab diamond with bright face-up presence, suited for a custom ring or pendant.",
    paypalLink: "#",
    placeholder: true,
    featured: false
  },
  {
    id: "moissanite-round-200",
    name: "2.00 CT Round Moissanite",
    category: "moissanite",
    price: 189, // EXAMPLE PRICE — not a live checkout amount
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
    description: "High-fire round moissanite loose stone with sharp brilliance for custom jewelry builds.",
    paypalLink: "#",
    placeholder: true,
    featured: false
  },
  {
    id: "moissanite-studs",
    name: "Moissanite Halo Stud Earrings",
    category: "moissanite",
    price: 149, // EXAMPLE PRICE — not a live checkout amount
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
    description: "Brilliant moissanite studs with a halo setting — everyday sparkle for daily wear or gifting.",
    paypalLink: "#",
    placeholder: true,
    featured: false
  },
  {
    id: "moissanite-pendant",
    name: "Moissanite Solitaire Pendant",
    category: "moissanite",
    price: 129, // EXAMPLE PRICE — not a live checkout amount
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=85",
    description: "Clean solitaire pendant with lively fire, ready to wear on a chain or style as a charm.",
    paypalLink: "#",
    placeholder: true,
    featured: false
  },
  {
    id: "sapphire-vivid-hot-pink-6-94ct",
    name: "6.94 CT Vivid Hot Pink Lab-Grown Sapphire Octagonal Cut",
    category: "gemstones",
    price: 85, // Official Whatnot Buy It Now amount (USD 85.00)
    image: "assets/images/sapphire-vivid-hot-pink-6-94ct.jpg",
    imageAlt: "Lab-grown 6.94 carat vivid hot pink sapphire, octagonal cut, shown with its AGL report",
    description: "Lab-grown vivid hot pink sapphire, octagonal cut, about 10 × 12 mm. AGL Certified. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "6.94 CT Vivid Hot Pink Lab-Grown Sapphire Octagonal Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "spinel-light-blue-1-908ct",
    name: "1.908 CT Light Blue Lab-Grown Spinel Princess Cut",
    category: "gemstones",
    price: 65, // Official Whatnot Buy It Now amount (USD 65.00)
    image: "assets/images/spinel-light-blue-1-908ct.jpg",
    imageAlt: "Lab-grown 1.908 carat light blue spinel, princess cut, shown with its AGL report",
    description: "Lab-grown light blue spinel, princess cut, about 7 × 7 mm. AGL Certified. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "1.908 CT Light Blue Lab-Grown Spinel Princess Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "spinel-cobalt-blue-2-534ct",
    name: "2.534 CT Cobalt Blue Lab-Grown Spinel Emerald Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/spinel-cobalt-blue-2-534ct.jpg",
    imageAlt: "Lab-grown 2.534 carat cobalt blue spinel, emerald cut, shown with its AGL report",
    description: "Lab-grown cobalt blue spinel, emerald cut, about 7.0 × 9.0 × 4.3 mm. AGL Certified. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "2.534 CT Cobalt Blue Lab-Grown Spinel Emerald Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-neon-blue-3-432ct",
    name: "3.432 CT Neon Blue YAG Emerald Cut",
    category: "gemstones",
    price: 95, // Official Whatnot Buy It Now amount (USD 95.00)
    image: "assets/images/yag-neon-blue-3-432ct.jpg",
    imageAlt: "Lab-created 3.432 carat neon blue YAG, emerald cut, shown with its AGL report",
    description: "Lab-created neon blue YAG (yttrium aluminum garnet), emerald cut, about 7.0 × 9.0 × 4.5 mm. AGL Certified, report AGLW611013105. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "3.432 CT Neon Blue YAG Emerald Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "sapphire-sakura-pink-3-87ct",
    name: "3.87 CT Sakura Pink Lab-Grown Sapphire Oval Cut",
    category: "gemstones",
    price: 80, // Official Whatnot Buy It Now amount (USD 80.00)
    image: "assets/images/sapphire-sakura-pink-3-87ct.jpg",
    imageAlt: "Lab-grown 3.87 carat Sakura pink sapphire, oval cut, shown with its AGL report",
    description: "Lab-grown Sakura pink sapphire, oval cut, about 7 × 9 mm (seller-provided weight). AGL Certified, report AGL261105580. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "3.87 CT Sakura Pink Lab-Grown Sapphire Oval Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "spinel-cobalt-blue-1-136ct",
    name: "1.136 CT Cobalt Blue Lab-Grown Spinel Asscher Cut",
    category: "gemstones",
    price: 95, // Official Whatnot Buy It Now amount (USD 95.00)
    image: "assets/images/spinel-cobalt-blue-1-136ct.jpg",
    imageAlt: "Lab-grown 1.136 carat cobalt blue spinel, Asscher cut, shown with its AGL report",
    description: "Lab-grown cobalt blue spinel, Asscher cut, about 6.0 × 6.0 × 3.4 mm. AGL Certified, report AGLW611012283. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "1.136 CT Cobalt Blue Lab-Grown Spinel Asscher Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "sapphire-yellow-2-434ct",
    name: "2.434 CT Yellow Lab-Grown Sapphire Oval Cut",
    category: "gemstones",
    price: 70, // Official Whatnot Buy It Now amount (USD 70.00)
    image: "assets/images/sapphire-yellow-2-434ct.jpg",
    imageAlt: "Lab-grown 2.434 carat yellow sapphire, oval cut, shown with its AGL report",
    description: "Lab-grown yellow sapphire, oval cut, about 7.0 × 9.0 × 4.6 mm. AGL Certified, report AGLW611011143. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "2.434 CT Yellow Lab-Grown Sapphire Oval Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-lavender-7-407ct",
    name: "7.407 CT Lavender YAG Oval Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/yag-lavender-7-407ct.jpg",
    imageAlt: "Lab-created 7.407 carat lavender YAG, oval cut, shown with its AGL report",
    description: "Lab-created lavender YAG (yttrium aluminum garnet), oval cut, about 10.0 × 12.0 × 6.4 mm. AGL Certified, report AGLW610021051. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "7.407 CT Lavender YAG Oval Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "emerald-green-0-48ct",
    name: "0.48 CT Green Lab-Grown Emerald Emerald Cut",
    category: "gemstones",
    price: 65, // Official Whatnot Buy It Now amount (USD 65.00)
    image: "assets/images/emerald-green-0-48ct.jpg",
    imageAlt: "Lab-grown 0.48 carat green emerald, emerald cut, shown with its IGL report",
    description: "Lab-grown green emerald, emerald cut, about 4.0 × 6.0 × 2.7 mm. IGL Certified, report IGL26110101403. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "0.48 CT Green Lab-Grown Emerald Emerald Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "sapphire-morgan-orange-3-42ct",
    name: "3.42 CT Morgan Orange Lab-Grown Sapphire Oval Brilliant Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/sapphire-morgan-orange-3-42ct.jpg",
    imageAlt: "Lab-grown 3.42 carat Morgan orange sapphire, oval brilliant cut, shown with its IGL report",
    description: "Lab-grown Morgan orange sapphire, oval brilliant cut, about 8.0 × 10.0 × 5.1 mm. IGL Certified, report IGL26110300285. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "3.42 CT Morgan Orange Lab-Grown Sapphire Oval Brilliant Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-neon-blue-6-87ct",
    name: "6.87 CT Neon Blue YAG Pear Brilliant Cut",
    category: "gemstones",
    price: 250, // Official Whatnot Buy It Now amount (USD 250.00)
    image: "assets/images/yag-neon-blue-6-87ct.jpg",
    imageAlt: "Lab-created 6.87 carat neon blue YAG, pear brilliant cut, shown with its IGL report",
    description: "Lab-created neon blue YAG (yttrium aluminum garnet), pear brilliant cut, about 9.0 × 13.0 × 6.3 mm. IGL Certified, report IGL26111000029. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "6.87 CT Neon Blue YAG Pear Brilliant Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-neon-blue-2-49ct",
    name: "2.49 CT Neon Blue YAG 7-Point Star Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/yag-neon-blue-2-49ct.jpg",
    imageAlt: "Lab-created 2.49 carat neon blue YAG, 7-point star cut, shown with its IGL report",
    description: "Lab-created neon blue YAG (yttrium aluminum garnet), 7-point star cut, about 8.0 × 8.0 × 5.3 mm. IGL Certified, report IGL26110400737. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "2.49 CT Neon Blue YAG 7-Point Star Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-lavender-11-31ct",
    name: "11.31 CT Lavender YAG Asscher Cut",
    category: "gemstones",
    price: 120, // Official Whatnot Buy It Now amount (USD 120.00)
    image: "assets/images/yag-lavender-11-31ct.jpg",
    imageAlt: "Lab-created 11.31 carat lavender YAG, Asscher cut, shown with its IGL report",
    description: "Lab-created lavender YAG (yttrium aluminum garnet), Asscher cut, about 12.0 × 12.0 × 7.6 mm. IGL Certified, report IGL26111300779. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "11.31 CT Lavender YAG Asscher Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "sapphire-hot-pink-7-42ct",
    name: "7.42 CT Hot Pink Lab-Grown Sapphire Hexagonal Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/sapphire-hot-pink-7-42ct.jpg",
    imageAlt: "Lab-grown 7.42 carat hot pink sapphire, hexagonal cut, shown with its IGL report",
    description: "Lab-grown hot pink sapphire, hexagonal cut, about 10.0 × 14.0 × 6.2 mm. IGL Certified, report IGL26111300060. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "7.42 CT Hot Pink Lab-Grown Sapphire Hexagonal Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "spinel-mint-green-4-85ct",
    name: "4.85 CT Mint Green Lab-Grown Spinel Marquise Brilliant Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/spinel-mint-green-4-85ct.jpg",
    imageAlt: "Lab-grown 4.85 carat mint green spinel, marquise brilliant cut, shown with its IGL report",
    description: "Lab-grown mint green spinel, marquise brilliant cut, about 8.0 × 16.0 × 5.0 mm. IGL Certified, report IGL26110900746. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "4.85 CT Mint Green Lab-Grown Spinel Marquise Brilliant Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "alexandrite-1-00ct",
    name: "1.00 CT Lab-Grown Alexandrite Heart Brilliant Cut, Blue to Red Color Change",
    category: "gemstones",
    price: 120, // Official Whatnot Buy It Now amount (USD 120.00)
    image: "assets/images/alexandrite-1-00ct.jpg",
    imageAlt: "Lab-grown 1.00 carat alexandrite, heart brilliant cut with blue-to-red color change, shown with its IGL report",
    description: "Lab-grown alexandrite, heart brilliant cut, color change from blue to red, about 6.0 × 6.0 × 4.1 mm. IGL Certified, report IGL26103101341. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "1.00 CT Lab-Grown Alexandrite Heart Brilliant Cut, Blue to Red Color Change | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-neon-blue-15-89ct",
    name: "15.89 CT Neon Blue YAG Oval Brilliant Cut",
    category: "gemstones",
    price: 300, // Official Whatnot Buy It Now amount (USD 300.00)
    image: "assets/images/yag-neon-blue-15-89ct.jpg",
    imageAlt: "Lab-created 15.89 carat neon blue YAG, oval brilliant cut, shown with its IGL report",
    description: "Lab-created neon blue YAG (yttrium aluminum garnet), oval brilliant cut, about 12.0 × 16.0 × 8.3 mm. IGL Certified, report IGL26111000208. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "15.89 CT Neon Blue YAG Oval Brilliant Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "sapphire-morganite-pink-4-29ct",
    name: "4.29 CT Morganite Pink Lab-Grown Sapphire Asscher Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/sapphire-morganite-pink-4-29ct.jpg",
    imageAlt: "Lab-grown 4.29 carat morganite pink sapphire, Asscher cut, shown with its IGL report",
    description: "Lab-grown morganite pink sapphire, Asscher cut, about 9.0 × 9.0 × 5.6 mm. IGL Certified, report IGL26110300731. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "4.29 CT Morganite Pink Lab-Grown Sapphire Asscher Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-lavender-8-51ct",
    name: "8.51 CT Lavender YAG Pear Brilliant Cut",
    category: "gemstones",
    price: 120, // Official Whatnot Buy It Now amount (USD 120.00)
    image: "assets/images/yag-lavender-8-51ct.jpg",
    imageAlt: "Lab-created 8.51 carat lavender YAG, pear brilliant cut, shown with its IGL report",
    description: "Lab-created lavender YAG (yttrium aluminum garnet), pear brilliant cut, about 10.0 × 14.0 × 6.8 mm. IGL Certified, report IGL26111000458. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "8.51 CT Lavender YAG Pear Brilliant Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "sapphire-cornflower-blue-8-29ct",
    name: "8.29 CT Cornflower Blue Lab-Grown Sapphire Dutch Marquise Cut",
    category: "gemstones",
    price: 100, // Official Whatnot Buy It Now amount (USD 100.00)
    image: "assets/images/sapphire-cornflower-blue-8-29ct.jpg",
    imageAlt: "Lab-grown 8.29 carat cornflower blue sapphire, Dutch marquise cut, shown with its IGL report",
    description: "Lab-grown cornflower blue sapphire, Dutch marquise cut, about 10.0 × 14.0 × 6.8 mm. IGL Certified, report IGL26110900325. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "8.29 CT Cornflower Blue Lab-Grown Sapphire Dutch Marquise Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "spinel-neon-green-6-228ct",
    name: "6.228 CT Neon Green Lab-Grown Spinel Oval Cut",
    category: "gemstones",
    price: 175, // Official Whatnot Buy It Now amount (USD 175.00)
    image: "assets/images/spinel-neon-green-6-228ct.jpg",
    imageAlt: "Lab-grown 6.228 carat neon green spinel, oval cut, shown with its AGL report",
    description: "Lab-grown neon green spinel, oval cut. AGL Certified. One of a kind — once it's sold, it's gone.",
    cert: "AGL",
    whatnotTitle: "6.228 CT Neon Green Lab-Grown Spinel Oval Cut | AGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "yag-neon-blue-2-63ct",
    name: "2.63 CT Neon Blue YAG 7-Point Star Cut",
    category: "gemstones",
    price: 120, // Official Whatnot Buy It Now amount (USD 120.00)
    image: "assets/images/yag-neon-blue-2-63ct.jpg",
    imageAlt: "Lab-created 2.63 carat neon blue YAG, 7-point star cut, shown with its IGL report",
    description: "Lab-created neon blue YAG (yttrium aluminum garnet), 7-point star cut. IGL Certified. One of a kind — once it's sold, it's gone.",
    cert: "IGL",
    whatnotTitle: "2.63 CT Neon Blue YAG 7-Point Star Cut | IGL Report Included",
    paypalLink: "",
    placeholder: false,
    featured: false
  },
  {
    id: "tennis-bracelet",
    name: "Moissanite Tennis Bracelet",
    category: "jewelry",
    price: 395, // EXAMPLE PRICE — not a live checkout amount
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=900&q=85",
    description: "Continuous line of moissanite stones in a classic tennis bracelet silhouette.",
    paypalLink: "#",
    placeholder: true,
    featured: false
  },
  {
    id: "halo-ring",
    name: "Halo Engagement-Style Ring",
    category: "jewelry",
    price: 275, // EXAMPLE PRICE — not a live checkout amount
    image: "https://images.unsplash.com/photo-1608042314453-ae338d80c427?auto=format&fit=crop&w=900&q=85",
    description: "Statement halo ring with a brilliant center and a surrounding frame of sparkle.",
    paypalLink: "#",
    placeholder: true,
    featured: false
  },
  {
    id: "gold-chain",
    name: "14K Gold Figaro Chain",
    category: "jewelry",
    price: 320, // EXAMPLE PRICE — not a live checkout amount
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=85",
    description: "Classic figaro-link chain in 14K gold — a versatile everyday or layering piece.",
    paypalLink: "#",
    placeholder: true,
    featured: false
  }
];
