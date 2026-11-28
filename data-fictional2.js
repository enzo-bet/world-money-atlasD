// More fictional money, one per line: Name | Work | Kind of source | Picture (c coin, n note, h chip, g gem, b bar) | Extra detail (optional)
// Collected from public lists (Wikipedia "Fictional currency", the List of fictional currencies wiki, Giant Bomb). Only the names, the works and the few
// details the lists give are used. Pictures are generic. Names and works belong to their owners.
const FICTIONAL2_RAW = `
Kalganids|Foundation series (Isaac Asimov)|Books and film|c|An entirely invented currency name from the Foundation books.
SVU (Standard Value Unit)|Demon Princes (Jack Vance)|Books and film|n|Used on most settled worlds and worth an hour of unskilled labour under set conditions. Notes are checked with a fake meter.
Artemisium|The Moon Metal (Garrett P. Serviss)|Books and film|b|A new mineral that replaces gold as the money standard in the story.
Obs (obligations)|The Great Explosion (Eric Frank Russell)|Books and film|h|Favours and obligations traded in a society with no money.
Steel coins|Dragonlance|Tabletop games|c|The main money of the world of Krynn, valued above gold by weight.
Quatloos|Star Trek: The Gamesters of Triskelion|TV and film|c|Gambling money in a Star Trek episode, and the name of a well-known anti-fraud website.
Credits|Total Recall|TV and film|h
Galactic credits|Doctor Who|TV and film|h
Federation credits|Star Trek|TV and film|h
Credits|Elite|Video games|h
Credits|Batman Beyond|TV and film|h
Credits|Babylon 5|TV and film|h
Space credit|F-Zero|Video games|h
Creds|Judge Dredd|Comics and cartoons|h
Imperial Credits (CrImps)|Traveller|Tabletop games|h
Pan-Galactic Credits|Star Frontiers|Tabletop games|h
Credits|Firefly and Serenity|TV and film|h|Shown alongside platinum coinage.
Guilder credits (creds)|Necromunda (Warhammer 40,000)|Tabletop games|h
Credits|Dirty Pair|Manga and anime|h
Credits|Freelancer|Video games|h
Air dollars|The Shape of Things to Come|Books and film|n
Altairian dollars|The Hitchhiker's Guide to the Galaxy|Books and film|n
Amero|North American Union stories|Books and film|n
Bison dollars|Street Fighter (film)|TV and film|n
Chronodollars|Heavy Metal (Harry Canyon)|TV and film|n
Crowns|Inheritance Trilogy|Books and film|c
Crowns (tenth-Crown)|Known Space (Larry Niven)|Books and film|c
Dollarpounds (pennycents)|Red Dwarf|TV and film|n
Dolleryen|Gunbuster|Manga and anime|n
Earth yen|Galaxina|TV and film|n
Ecu|Zero no Tsukaima|Manga and anime|c
Fuseodollar|Night's Dawn Trilogy|Books and film|n
Gold crowns, silver shillings and copper pennies|Warhammer World|Tabletop games|c
Jesus dollars|The Accidental Time Machine|Books and film|n
Kongbucks|Snow Crash|Books and film|n
Hong Kong Luna dollar|The Moon Is a Harsh Mistress|Books and film|n
Loonies|Anachronox|Video games|c
New yen|Sprawl stories (William Gibson)|Books and film|n
Nuyen|Shadowrun|Tabletop games|h
Oceanian dollar|Nineteen Eighty-Four|Books and film|n|Divided into cents.
Piastras|Bruguera comics|Comics and cartoons|c
Sens|Fullmetal Alchemist|Manga and anime|c
Sequins|Mars trilogy (Kim Stanley Robinson)|Books and film|c
Space bucks|Spaceballs|TV and film|n
Yen-euro-dollars|Ghost in the Shell: Stand Alone Complex|Manga and anime|n
A-sia|Ghost in the Shell: Stand Alone Complex|Manga and anime|n
Aurics|Domination of the Draka|Books and film|c
Bolts|Ratchet and Clank|Video games|g
Bolts|Mega Man (from Mega Man 7)|Video games|g
Buttons|H.R. Pufnstuf|TV and film|c
C-bills|BattleTech|Tabletop games|h
Crescents|The Chronicles of Narnia (Calormen)|Books and film|c
Cubits|Battlestar Galactica|TV and film|c
Dollops and sments|Chowder|Comics and cartoons|c
Flanian pobble beads|The Hitchhiker's Guide to the Galaxy|Books and film|g
Glimmer|Destiny|Video games|g
Grotznits|Doctor Who|TV and film|c
Grubnick|Elbonia (Dilbert)|Comics and cartoons|c
Hytes and kules|Mobile Suit Gundam 0080|Manga and anime|c
Jenny|Hunter x Hunter|Manga and anime|c
Kan|Bleach|Manga and anime|c
Khor|The Adventures of Tintin (Syldavia)|Comics and cartoons|c
Lien|RWBY|TV and film|h
Lusters|Keeper of the Lost Cities|Books and film|g
Monies|Invader Zim|Comics and cartoons|c
Nargs|Doctor Who|TV and film|c
Ningi|The Hitchhiker's Guide to the Galaxy|Books and film|c
Ozol|Alastor (Jack Vance)|Books and film|c
Pazoozas|Fractured Fairy Tales|Comics and cartoons|c
Professorland Funbucks|Futurama|TV and film|n
Rasbukniks|Li'l Abner|Comics and cartoons|c
Roon|Helliconia|Books and film|c
Schrute Bucks|The Office|TV and film|n|A made-up company currency in a running joke.
Septims|Tamriel (see the Elder Scrolls entry)|Video games|c
Snelfu|Cyberchase|Comics and cartoons|c
Solari|Dune|Books and film|c
Stellars and minims|Citizen of the Galaxy|Books and film|c
Teef|Warhammer 40,000 (Orks)|Tabletop games|c|The Orks' money is teeth.
Tik, agol, smerduk, rilk and glulditch|Lankhmar|Books and film|c
Trenni|Spice and Wolf|Manga and anime|c
Warp tokens|Warhammer World|Tabletop games|c
Whuffie|Down and Out in the Magic Kingdom|Books and film|h|Money made of reputation.
Widgets|Bionicle|Comics and cartoons|c
Wong|Outlaw Star|Manga and anime|c
Woolongs|Cowboy Bebop|Manga and anime|c
Zeni|Dragon Ball|Manga and anime|c
Zulacks|Heavy Metal (Captain Sternn)|TV and film|c
Dirt|Waterworld|TV and film|g|Dry land is the rare thing that is worth something.
Energon|Transformers|Comics and cartoons|g
Naquadah|Stargate SG-1|TV and film|g
Melange (spice)|Dune|Books and film|g
Water|Dune, Ice Pirates and Star Trek: Voyager|Books and film|g
Adena|Lineage|Online games|c
Alz|Cabal Online|Online games|c
Baum|Alex Kidd series|Video games|c
Bits|Suikoden|Video games|c
Blingz|Bratz games|Video games|c
Bolgs and lunars|RuneQuest (Glorantha)|Tabletop games|c
Bounty|Too Human|Video games|c
Brouzouf|E.Y.E: Divine Cybermancy|Video games|c
Buckazoids|Space Quest|Video games|c
Koopa bits|Super Mario|Video games|c
cR (credits)|Halo|Video games|h
ISK (Interstellar Kredits)|EVE Online|Online games|h
Credit chits|Deus Ex|Video games|h
Club Penguin coins|Club Penguin|Online games|c
COAM|Armored Core 6|Video games|h
Dagols|Radiata Stories|Video games|c
Denars|Mount and Blade|Video games|c
Dil|2Moons|Online games|c
Dotori|Cyworld|Online games|g|Acorns bought online to decorate a virtual room.
Drebin points|Metal Gear Solid 4|Video games|h
Ferg|Jinxter|Video games|c
Filari, monetari, guilders and obsidian coins|Ultima VII and VIII|Video games|c
Firebirds|Emperor of the Fading Suns|Tabletop games|c
Fol|Star Ocean|Video games|c
Funds|Advance Wars|Video games|c
Gald|Tales series|Video games|c
Gella|Wild Arms|Video games|c
Geon|Kal Online|Online games|c
Gilda|Dark Cloud|Video games|c
Goth|Ogre Battle|Video games|c
Hell (HL)|Disgaea|Video games|c
Influence and infamy|City of Heroes and City of Villains|Online games|h
Ka-ching|Patapon|Video games|c
Keros|SaGa 2|Video games|c
Jellybeans|Toontown Online|Online games|g
Lucre|Seiken Densetsu|Video games|c
Linden dollars|Second Life|Online games|h|Spent inside the virtual world and exchanged for real money.
Meat|Kingdom of Loathing|Online games|c
Meseta|Phantasy Star|Video games|c
Mesos|MapleStory|Online games|c
Mito|Drift City|Online games|c
Moolah|Oddworld|Video games|c
Munny|Kingdom Hearts|Video games|g
Neopoints|Neopets|Online games|c
Nanites|System Shock 2|Video games|h
Oth|Valkyrie Profile|Video games|c
Penya and perin|FlyFF|Online games|c
Project Entropia dollars (PED)|Entropia Universe|Online games|h|Can be exchanged for real money.
Pang|Pangya|Online games|c
Pearls|Beyond Good and Evil|Video games|g
Pokos|Pikmin|Video games|g
Potch|Suikoden|Video games|c
Pyreals|Asheron's Call|Online games|c
Resource units|Star Control II|Video games|h
Scarabs|Star Fox Adventures|Video games|g
Drakes|The Elder Scrolls|Video games|c
Sovereigns|Knights of Xentar|Video games|c
Sporebucks|Spore|Video games|c
Studs|LEGO video games|Video games|c|Small studs collected as you smash and build.
Tokkul|RuneScape|Online games|g
Trading sticks|RuneScape|Online games|b
United Earth Credits (UEC)|Star Citizen|Video games|h
Uroch|Steambot Chronicles|Video games|c
Warl|Trapt|Video games|c
Zehn|Rogue Galaxy|Video games|c
Zeny|Ragnarok Online|Online games|c
Zenny|Breath of Fire, Monster Hunter and Mega Man|Video games|c
Zorkmids|Zork and NetHack|Video games|c
Zulie|ROSE Online|Online games|c
Pokébucks|Pokemon|Video games|c
`;
