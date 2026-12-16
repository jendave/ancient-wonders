/**
 * Ancient Wonders planet types for the foundry-ironsworn location sheet.
 *
 * Table ids are RollTable ids in the "Ancient Wonders Oracles" compendium (json-packs/ancient-wonders-oracles).
 * `script/validate-planets.mjs` checks every id during the build.
 *
 * Planet type fields:
 *   value    The stored planet class (actor.system.klass); also matched against the Planetary Class table's results
 *   label    The lang/en.json key of the name shown in the planet type list
 *   image    The Starforged planet token used for this type (Starforged-Planet-Token-<image>-01.webp)
 *   names    Table for the "random name" button
 *   oracles  Rows of oracle buttons. A button has a `table`, or `regions` (one table per region: terminus,
 *            outlands, expanse). `firstLook` buttons are rolled by First Look; `qty` is shown after the title.
 */

/** Planet types added by Ancient Wonders */
export const PLANET_TYPES = [
	{
		"value": "anomalous",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.anomalous",
		"image": "Shattered",
		"names": "XYrdTwZLqfwJom1z",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "mhFLlKNapMzoogNy",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "Qvf4JZxjJbv3jEl8",
						"outlands": "GOVU3EeqwImsnmrs",
						"expanse": "wUb0Qfky7Y3Z9eDE"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "54N1XSvr0B2zOXNc"
				},
				{
					"title": "Surface feature",
					"table": "1ioUzLwA0CHBnBBv",
					"qty": "1-2"
				}
			],
			[
				{
					"title": "Extraplanetary Biome",
					"table": "Nya7ZeNatcdSfeUl"
				}
			]
		]
	},
	{
		"value": "chemical",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.chemical",
		"image": "Tainted",
		"names": "G4Nlj1U3c123cgGi",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "DgTyCF19x19BgXBE",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "VT79p5DxqX0K5kOX",
						"outlands": "1eLZnX546gbQl1N4",
						"expanse": "dm1iA8k1ixxFONVn"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "X9BiyLO6frr5M4mz"
				},
				{
					"title": "Surface feature",
					"table": "X37QPx76wpiU3feD",
					"qty": "1-2"
				}
			],
			[
				{
					"title": "Biome",
					"table": "pF9e9QIJvc13qi8h"
				}
			],
			[
				{
					"title": "Biome Feature (Acid)",
					"table": "gkBsCOsNxGSVA8Rj"
				},
				{
					"title": "Biome Feature (Ammonia)",
					"table": "wf7Q2StbfvQVY1ZH"
				},
				{
					"title": "Biome Feature (Ethane)",
					"table": "8nZG0ehZKIfRMHtH"
				}
			],
			[
				{
					"title": "Biome Feature (Hydrocarbon)",
					"table": "vE3sZ40ewq7hzHHP"
				},
				{
					"title": "Biome Feature (Methane)",
					"table": "791FPJMF3OSvB6z2"
				},
				{
					"title": "Biome Feature (Sulfur)",
					"table": "TZaligQbxeMq9tcf"
				}
			]
		]
	},
	{
		"value": "crystalline",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.crystalline",
		"image": "Ice",
		"names": "DdSmR8LYfk5NWTWY",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "WJuH3fevVJ4jyGMd",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "PLzTSIirsxPhb8DZ",
						"outlands": "5CX7VW4N7Mr94Q5Q",
						"expanse": "YDmxCZ771eJ7VWKt"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "F5PkygI75oCpAfA2"
				},
				{
					"title": "Surface feature",
					"table": "uq7fw0rHnd00lycg",
					"qty": "1-2"
				}
			],
			[
				{
					"title": "Crystal Rarity",
					"table": "2WbmFaioHc0nwaJr"
				}
			],
			[
				{
					"title": "Crystal Type (Exotic)",
					"table": "IrhwtsIJrXY0eHi5"
				},
				{
					"title": "Crystal Type (Non-precious)",
					"table": "xkAtS29bEsXiJWXa"
				},
				{
					"title": "Crystal Type (Precious)",
					"table": "gtMIaKZAvje6EcNc"
				}
			],
			[
				{
					"title": "Crystal Type (Semi-precious)",
					"table": "FV52FciXucRUMDCN"
				}
			]
		]
	},
	{
		"value": "ecumenopolis",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.ecumenopolis",
		"image": "Vital",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "JBVYlH56v0h0H1YZ",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "7riaWuSvH7k8a4kZ",
						"outlands": "rnuo5Xt1FHkxsD8F",
						"expanse": "wbArJQUGVDC1zs6n"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "o47TNUgS1VXcgQrS"
				},
				{
					"title": "Surface feature",
					"table": "5RcdNeXxYVx5oSDD",
					"qty": "1-2"
				}
			]
		]
	},
	{
		"value": "karst",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.karst",
		"image": "Rocky",
		"names": "GKIYyv5olJIZrbPG",
		"oracles": [
			[
				{
					"title": "Surface Environment",
					"table": "zUUECrXy4zJxQJ3x",
					"firstLook": true
				}
			],
			[
				{
					"title": "Subterranean Environment (Crystalline Surface)",
					"table": "Xphch5ofNxgpBt9a"
				},
				{
					"title": "Subterranean Environment (Desert Surface)",
					"table": "gJegH8kiKtIIX71k"
				},
				{
					"title": "Subterranean Environment (Furnace Surface)",
					"table": "abtSZAJc43iP7nrt"
				}
			],
			[
				{
					"title": "Subterranean Environment (Grave Surface)",
					"table": "rJpQItydo7hNaLN3"
				},
				{
					"title": "Subterranean Environment (Ice Surface)",
					"table": "HfemCx7atjccRRXO"
				},
				{
					"title": "Subterranean Environment (Jungle Surface)",
					"table": "uSEWF19WTAT8LnhO"
				}
			],
			[
				{
					"title": "Subterranean Environment (Metallic Surface)",
					"table": "iqlRqQgzSjBijxIF"
				},
				{
					"title": "Subterranean Environment (Rocky Surface)",
					"table": "7lQ71hy1P7WSfDEt"
				},
				{
					"title": "Subterranean Environment (Tainted Surface)",
					"table": "nfDshNGugUCK7xZb"
				}
			],
			[
				{
					"title": "Subterranean Environment (Vital Surface)",
					"table": "oXRjZEh5dMemeZK6"
				}
			]
		]
	},
	{
		"value": "kintsugi",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.kintsugi",
		"image": "Shattered",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "QhDeDQN2dk0Y7hm8",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "7ISuWDRBQKuDy8xB",
						"outlands": "RUzjc4wzAbYkRXxN",
						"expanse": "qcddnRRXGcw0CBYA"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "KbifVkCB1ubEYSFm"
				},
				{
					"title": "Surface feature",
					"table": "fOjigK82zgQVRuAx",
					"qty": "1-2"
				}
			],
			[
				{
					"title": "Landscape Style",
					"table": "IK1rBfAMNGFrU3N5"
				},
				{
					"title": "Purpose",
					"table": "H2aQQROxkeHCrVVY"
				},
				{
					"title": "Subject",
					"table": "R2QgJJCW04YslGMH"
				}
			]
		]
	},
	{
		"value": "living",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.living",
		"image": "Jungle",
		"names": "QLUTYwlTtUQSFmKk",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "RLBs8eea34aut1Aa",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "tvyNUATJwQmtjk6l",
						"outlands": "yVst4AMicZLvJX3a",
						"expanse": "7uCDcxtKDAlZwtyR"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "WmWrtk6HnZQqkPFs"
				},
				{
					"title": "Surface feature",
					"table": "83ms2RDRp0kYOy3N",
					"qty": "1-2"
				}
			],
			[
				{
					"title": "Animal Organic Matter",
					"table": "Gsk8NoieeVgH1T7Q"
				},
				{
					"title": "Cursed Lurking Threat",
					"table": "oz5XhXaI94pjhWUr"
				},
				{
					"title": "Cursed Underground Feature",
					"table": "HQD3Ld0lRosuOEMl"
				}
			],
			[
				{
					"title": "Epidermis",
					"table": "Dm3zTG0xSFXQtxIa"
				},
				{
					"title": "Lurking Threat",
					"table": "z2IQdwcPgHJta8cp"
				},
				{
					"title": "Nucleus",
					"table": "tcllyzw7nwnSzNU3"
				}
			],
			[
				{
					"title": "Periosteum",
					"table": "2wWrbrX5BY8MJXXQ"
				},
				{
					"title": "Underground Feature",
					"table": "DBs4CyOQukV3ZBm3"
				},
				{
					"title": "Underground Opportunity",
					"table": "Zg2hlExl3BBu7jYV"
				}
			],
			[
				{
					"title": "Underground Peril",
					"table": "HUzVcnjtOguERGly"
				}
			]
		]
	},
	{
		"value": "metallic",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.metallic",
		"image": "Grave",
		"names": "b3j1lbHXjeTSok3r",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "f0F0yHOM6xuGUbR6",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "TbjacTraRdSZpnlY",
						"outlands": "4uEWHaaLbk0xOPl2",
						"expanse": "gvYbc2YnGFqDxhP6"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "W8BS5L0KtVhUjvKL"
				},
				{
					"title": "Surface feature",
					"table": "s8NLKKiG6beCBbS0",
					"qty": "1-2"
				}
			],
			[
				{
					"title": "Metal Rarity",
					"table": "rusFi8xahjJhjZut"
				}
			],
			[
				{
					"title": "Metal Type (Exotic)",
					"table": "Ox7dGjlNLxgFerbJ"
				},
				{
					"title": "Metal Type (Non-ferrous)",
					"table": "zvS31OVYOZsx0cRb"
				},
				{
					"title": "Metal Type (Precious)",
					"table": "cjArgQgpGuF8lWv9"
				}
			]
		]
	},
	{
		"value": "quarry",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.quarry",
		"image": "Grave",
		"oracles": [
			[
				{
					"title": "Atmosphere",
					"table": "nmKAdFrjYZCJpUVZ",
					"firstLook": true
				}
			],
			[
				{
					"title": "Settlements",
					"regions": {
						"terminus": "uubwNmi9DgfIJR3P",
						"outlands": "XQ4ptT4scMO0TKGb",
						"expanse": "6yiMhrv2GcrZgUXk"
					},
					"firstLook": true
				},
				{
					"title": "Life",
					"table": "cwdecZ6Z19A3scSL"
				},
				{
					"title": "Surface feature",
					"table": "pmBTWPBs6rLO0nb1",
					"qty": "1-2"
				}
			]
		]
	},
	{
		"value": "tidally-locked",
		"label": "ANCIENT_WONDERS.LOCATION.TYPE.tidally-locked",
		"image": "Desert",
		"names": "MsnOXgZo8LfU34G1",
		"oracles": [
			[
				{
					"title": "Light Side Planetary Class",
					"table": "KZhCyoMbb3zoGtYL",
					"firstLook": true
				}
			],
			[
				{
					"title": "Central Band (Two Between Classes)",
					"table": "ypSJGHgexawhMhmK"
				},
				{
					"title": "Central Band (Three Between Classes)",
					"table": "fOTcI2WH4tPSqzMK"
				},
				{
					"title": "Central Band (Four Between Classes)",
					"table": "zglmmfT9KCon6cGt"
				}
			],
			[
				{
					"title": "Central Band (Five Between Classes)",
					"table": "2hvbUUgtD5ReAOQs"
				},
				{
					"title": "Central Band (Six Between Classes)",
					"table": "F4hR8ZYEAbZ0Byrz"
				},
				{
					"title": "Central Band (Seven Between Classes)",
					"table": "L4Xlp6kaDsVsQCsS"
				}
			],
			[
				{
					"title": "Central Band (Eight Between Classes)",
					"table": "zBocCeFDey9M66cy"
				},
				{
					"title": "Central Band (Nine Between Classes)",
					"table": "k80kPH31nIPcMgBl"
				},
				{
					"title": "Central Band (Ten Between Classes)",
					"table": "xf9sN7GARiQpCN94"
				}
			],
			[
				{
					"title": "Dark Side (Crystalline World)",
					"table": "cE7fGh5H0B5qKBpW"
				},
				{
					"title": "Dark Side (Desert World)",
					"table": "YharEytojInIifht"
				},
				{
					"title": "Dark Side (Furnace World)",
					"table": "d3r54aWbWGcAm85c"
				}
			],
			[
				{
					"title": "Dark Side (Grave World)",
					"table": "CH57QqYLZnSy3Cr3"
				},
				{
					"title": "Dark Side (Jungle World)",
					"table": "PJyyh31OEbxxnrew"
				},
				{
					"title": "Dark Side (Metallic World)",
					"table": "CxL6KGVQkI4zB1YM"
				}
			],
			[
				{
					"title": "Dark Side (Ocean World)",
					"table": "gs0o9gLMdq72LCZH"
				},
				{
					"title": "Dark Side (Rocky World)",
					"table": "rtqFB8FTYn00L8q1"
				},
				{
					"title": "Dark Side (Tainted World)",
					"table": "gQITiGYZ4Z1bvdYu"
				}
			],
			[
				{
					"title": "Dark Side (Vital World)",
					"table": "ozmrYnS1oPXyYVYd"
				}
			]
		]
	}
];

/** Extra oracle rows for the standard Starforged planet types, keyed by planet class */
export const PLANET_EXTRAS = {
	"desert": [
		[
			{
				"title": "Biome",
				"table": "oUT1NDBesvhT8Qis"
			}
		],
		[
			{
				"title": "Biome Diversity (Dwarf, lesser, small, medium)",
				"table": "7xNVmudybgxVFdvj"
			},
			{
				"title": "Biome Diversity (Large, huge, giant, enormous)",
				"table": "oihuTBMSKDbkh5IM"
			},
			{
				"title": "Biome Diversity (Massive, titanic, colossal, vast)",
				"table": "KaFHsuc9Vdpy0eNc"
			}
		],
		[
			{
				"title": "Biome Feature (Badlands)",
				"table": "QsyHLRE5g9E8YKyA"
			},
			{
				"title": "Biome Feature (Dune)",
				"table": "GItpCcaVQOK9MWV0"
			},
			{
				"title": "Biome Feature (Mesa)",
				"table": "zFz8bl8g2jhTQafZ"
			}
		],
		[
			{
				"title": "Biome Feature (Oasis)",
				"table": "5DNsOouqNw2JM4p6"
			},
			{
				"title": "Biome Feature (Salt Flat)",
				"table": "J2xEJKnFxy9pCYrr"
			},
			{
				"title": "Biome Feature (Semi-Arid)",
				"table": "el6FcfYlRsO7eg6Q"
			}
		],
		[
			{
				"title": "Biome Feature (Steppe)",
				"table": "RCN97y2pcarLPtCj"
			},
			{
				"title": "Biome Feature (Veld)",
				"table": "gu7TqK03YmbdtCyz"
			}
		]
	],
	"furnace": [
		[
			{
				"title": "Biome",
				"table": "MaFrpVuBrYrwwOt0"
			}
		],
		[
			{
				"title": "Biome Diversity (Dwarf, lesser, small, medium)",
				"table": "CAf6jHEUFLPqaL0M"
			},
			{
				"title": "Biome Diversity (Large, huge, giant, enormous)",
				"table": "ajxrylEPSiWp753q"
			},
			{
				"title": "Biome Diversity (Massive, titanic, colossal, vast)",
				"table": "XPzuERZybMHRvuJR"
			}
		],
		[
			{
				"title": "Biome Feature (Ash)",
				"table": "2QucnkKyzmVWAGDI"
			},
			{
				"title": "Biome Feature (Hothouse)",
				"table": "2ZmfBcixmbwd2ncw"
			},
			{
				"title": "Biome Feature (Volcanic)",
				"table": "jbfqfXFV12gOWtZt"
			}
		]
	],
	"ice": [
		[
			{
				"title": "Biome",
				"table": "2CT88OtADFp90BVt"
			}
		],
		[
			{
				"title": "Biome Diversity (Dwarf, lesser, small, medium)",
				"table": "WTUAxP4eEbYPA8fH"
			},
			{
				"title": "Biome Diversity (Large, huge, giant, enormous)",
				"table": "pKFHKAy35WkUgjYT"
			},
			{
				"title": "Biome Diversity (Massive, titanic, colossal, vast)",
				"table": "1pwsOvvJBX24jHk1"
			}
		],
		[
			{
				"title": "Biome Feature (Cryoflora)",
				"table": "Esyr7qO9GRThzoA9"
			},
			{
				"title": "Biome Feature (Frigid)",
				"table": "IQSiZsax9GSZpK2j"
			},
			{
				"title": "Biome Feature (Geothermal)",
				"table": "uuJHjI0uJj3U2xFD"
			}
		],
		[
			{
				"title": "Biome Feature (Glacial)",
				"table": "LVZMThh2x1MYfpQY"
			},
			{
				"title": "Biome Feature (Glaciovolcanic)",
				"table": "hGZQH65ENwSyoYMZ"
			},
			{
				"title": "Biome Feature (Iceberg)",
				"table": "zXFlJwyIkMfV9fUy"
			}
		],
		[
			{
				"title": "Biome Feature (Snow)",
				"table": "MOCBDOTminoEpn1y"
			},
			{
				"title": "Biome Feature (Subglacial)",
				"table": "K5MIGKaZSliqXuu3"
			}
		]
	],
	"jovian": [
		[
			{
				"title": "Planetary Heat",
				"table": "xip6uy1ahhXJexWL"
			}
		]
	],
	"jungle": [
		[
			{
				"title": "Biome",
				"table": "0nw9k3he2DEeEEUR"
			}
		],
		[
			{
				"title": "Biome Diversity (Dwarf, lesser, small, medium)",
				"table": "ntt4pFxvMq6cPBNA"
			},
			{
				"title": "Biome Diversity (Large, huge, giant, enormous)",
				"table": "0RKpXo4zxv0WNDYU"
			},
			{
				"title": "Biome Diversity (Massive, titanic, colossal, vast)",
				"table": "4VHLuvgN7HjH4Is4"
			}
		],
		[
			{
				"title": "Biome Feature (Bioluminescent)",
				"table": "xsf988IiEi5j0mfB"
			},
			{
				"title": "Biome Feature (Cenote)",
				"table": "Lz5613iN4DiAAkiA"
			},
			{
				"title": "Biome Feature (Forest)",
				"table": "sb9PZBF8rorFztdq"
			}
		],
		[
			{
				"title": "Biome Feature (Megaflora)",
				"table": "KagFNL6UhRDoyLGs"
			},
			{
				"title": "Biome Feature (Petrified Forest)",
				"table": "Dgqoq8XNXv0KzDSA"
			},
			{
				"title": "Biome Feature (Rainforest)",
				"table": "hf0VeyUweHe6DYjo"
			}
		],
		[
			{
				"title": "Biome Feature (Swamp)",
				"table": "fXU3eDZmI2RFhgYT"
			},
			{
				"title": "Biome Feature (Tepui)",
				"table": "rGGheq6YsleAYfKy"
			}
		]
	],
	"ocean": [
		[
			{
				"title": "Biome",
				"table": "W4PAc18xBVcpY0Jl"
			}
		],
		[
			{
				"title": "Biome Diversity (Dwarf, lesser, small, medium)",
				"table": "vqT45xNo5zGzdoSS"
			},
			{
				"title": "Biome Diversity (Large, huge, giant, enormous)",
				"table": "nfNk4ikMpvnod9DA"
			},
			{
				"title": "Biome Diversity (Massive, titanic, colossal, vast)",
				"table": "pHszGDRQmUhcLzFM"
			}
		],
		[
			{
				"title": "Biome Feature (Archipelago)",
				"table": "qjwj4d9kKekHy44M"
			},
			{
				"title": "Biome Feature (Atoll)",
				"table": "TmNcVa4UDPFNIPCP"
			},
			{
				"title": "Biome Feature (Crag)",
				"table": "dBIgMu9U2RLNh0UE"
			}
		],
		[
			{
				"title": "Biome Feature (Hycean)",
				"table": "4BVYrfdjH6elED8E"
			},
			{
				"title": "Biome Feature (Mangrove)",
				"table": "KecMjMxZs9mCokFk"
			},
			{
				"title": "Biome Feature (Reef)",
				"table": "bAkXpfnFh8YsPEEw"
			}
		]
	],
	"rocky": [
		[
			{
				"title": "Biome",
				"table": "WPF55zCSgb8c4Mkb"
			}
		],
		[
			{
				"title": "Biome Diversity (Dwarf, lesser, small, medium)",
				"table": "64s6iNJgUZ65Vhrr"
			},
			{
				"title": "Biome Diversity (Large, huge, giant, enormous)",
				"table": "c4Vni4G08HwdGpgc"
			},
			{
				"title": "Biome Diversity (Massive, titanic, colossal, vast)",
				"table": "T1dEU7n8qY9nkAbt"
			}
		],
		[
			{
				"title": "Biome Feature (Aeolian)",
				"table": "fsaOn2xA5d7UNHYs"
			},
			{
				"title": "Biome Feature (Basalt)",
				"table": "4EPZpXlKicP7WiIj"
			},
			{
				"title": "Biome Feature (Bleak)",
				"table": "CcBSO4d2DYyy3VVq"
			}
		],
		[
			{
				"title": "Biome Feature (Bog)",
				"table": "QYLco9GztkFXbq7x"
			},
			{
				"title": "Biome Feature (Mud)",
				"table": "wgj4PM2lMPw1Yaak"
			}
		]
	],
	"tainted": [
		[
			{
				"title": "Biome",
				"table": "BtMhavm4ELNjlgv4"
			}
		],
		[
			{
				"title": "Biome Feature (Hive)",
				"table": "462QQ8mHrOJ1j8Dl"
			},
			{
				"title": "Biome Feature (Mutagenic)",
				"table": "i6aJuStlbFnemNKk"
			},
			{
				"title": "Biome Feature (Mycelium)",
				"table": "axKbBf8jDJtStZii"
			}
		]
	],
	"vital": [
		[
			{
				"title": "Biome",
				"table": "bmUlqLjqkHdeERYX"
			}
		],
		[
			{
				"title": "Biome Diversity (Dwarf, lesser, small, medium)",
				"table": "S327SAtmZJ4yvOSz"
			},
			{
				"title": "Biome Diversity (Large, huge, giant, enormous)",
				"table": "ZTdxMp03JGUM99sm"
			},
			{
				"title": "Biome Diversity (Massive, titanic, colossal, vast)",
				"table": "Oqh74tyPRSrxCZK6"
			}
		],
		[
			{
				"title": "Biome Feature (Grassland)",
				"table": "3cRd0hGBr0k9YoPG"
			},
			{
				"title": "Biome Feature (Jungle)",
				"table": "iGT0cedtQUkHBvTW"
			},
			{
				"title": "Biome Feature (Savanna)",
				"table": "8GrplB8g8fyzh6kY"
			}
		],
		[
			{
				"title": "Biome Feature (Taiga)",
				"table": "47nt2Xmg5O7CQicJ"
			}
		]
	]
};

/** The Ancient Wonders Planetary Class table, which includes the new planet types */
export const PLANETARY_CLASS_TABLE = "qu0N89mnB5H7sV5n";
