const LEVELS = [
    {
        name: "Adramelech",
        host: "Gxterne",
        creators: ["Gxterne", "FallingStar"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "Unlisted / Private",
        password: "N/A",
        length: "4 minutes and 53 seconds",
        youtubeId: "9cC-r1Az450",
        progress: []
    },
    {
        name: "Perdition",
        host: "SylenPaws",
        creators: ["SylenPaws"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "145109287",
        password: "Free copy",
        length: "2 minutes and 54 seconds",
        youtubeId: "muguf",
        progress: []
    }, 
       {
        name: "The Human Limit",
        host: "Sneze",
        creators: ["The Elite", "Sneze", "mordoc7", "Blueskii", "dutchiee", "KlaurosssS", "Duque", "Sh3bam2", "Vnds", "HumbJumb", "nCarver", "Apunch", "XCHINES", "Peng", "ItsC", "ozmicWarrior", "Walghani", "FreddyDash", "pumpkiny", "seel", "xenith", "blizzard", "PurXion", "kngstn", "xVolo", "kalvinn", "Vexex", "rubrum"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "151825257",
        password: "Free copy",
        length: "1 minute and 25 seconds",
        youtubeId: "mgNnWLCuE84",
        progress: []
    }, 
     {
        name: "LiGHtmArE",
        host: "eightos",
        creators: ["eightos"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "77233362",
        password: "Free copy",
        length: "2 minutes and 55 seconds",
        youtubeId: "f",
        progress: []
    }, 
    {
        name: "Aeternus",
        host: "Riot",
        creators: ["Riot", "ryamu", "pluff", "icedcave", "Deadlox", "Burgadahz", "and more"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "102647436 (Riot) / 102646926 (ryamu)",
        password: "Free copy",
        length: "1 minute and 14 seconds",
        youtubeId: "WIjuyPd3kck",
        progress: [
            { player: "Bacon", percent: "60-100", video: "https://youtu.be/m0gtnrgfoN0?is=RXgCUySRywD45P3v"},
            { player: "Shock", percent: "56-78", video: "https://youtu.be/E74Yj3lbUdY?is=MwNkvyfKN8p9C4X3"}
        ]
    },
    {
        name: "Death Corridor (Original)",
        host: "KaotikJumper",
        creators: ["KaotikJumper"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "10314379",
        password: "Free copy",
        length: "2 minutes and 7 seconds",
        youtubeId: "KFXyfu2p0uM",
        progress: []
    },
    {
        name: "Tsunami",
        host: "OniLinkGD",
        creators: ["OniLinkGD"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "123680258 (Original) / 136013925 (Modified)",
        password: "Free copy",
        length: "3 minutes and 29 seconds",
        youtubeId: "sIzd_Duli6A",
        progress: []
    },
    {
        name: "KOCMOC Unleashed",
        host: "Cherry Team",
        creators: ["Cherry Team"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "Unlisted / Private (109525252 showcase / 138039255 layout copy)",
        password: "Free copy (for public 2.2 copies)",
        length: "1 minute and 40 seconds",
        youtubeId: "mL0y4HWpPlU",
        progress: []
    },
    {
        name: "Angelicide",
        host: "lexycat / Madison Yuko",
        creators: ["lexycat", "Madison Yuko"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "102135018",
        password: "Free copy",
        length: "1 minute and 31 seconds",
        youtubeId: "dkqD0JY9UNI",
        progress: []
    },
    {
        name: "Deep Sea",
        host: "Atmosgd",
        creators: ["Atmosgd", "squeeg"],
        verifier: "Squeeg",
        status: "Upcoming",
        id: "N/A",
        password: "N/A",
        length: "N/A",
        youtubeId: "",
        progress: []
    },
    {
        name: "Heliopolis",
        host: "MindCap",
        creators: ["MindCap", "and mega-collab team"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "136530685",
        password: "Free copy",
        length: "2 minutes and 19 seconds",
        youtubeId: "BipoaXc-AS",
        progress: [
            {player: "Zoink", percent: "80%x3", video: "https://youtu.be/AV5vST2Xlow?is=T92fP3aBvjXiteuw"}
             ]
    },
    {
        name: "Exasperation",
        host: "Thycket",
        creators: ["Thycket"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "31325851",
        password: "Free copy",
        length: "4 minutes and 58 seconds",
        youtubeId: "vkOT5Oooi2Q",
        progress: []
    },
    {
        name: "Silent Clubstep II",
        host: "Sailent",
        creators: ["Sailent"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "Unlisted / Private (Public copies exist via open verification)",
        password: "Free copy (Public 2.2 open verification copies)",
        length: "~1 minute and 27 seconds",
        youtubeId: "3Nqt5O7ypsI",
        progress: []
    },
    {
        name: "Sweeping Demon II",
        host: "Temp / Taiago",
        creators: ["Temp", "and collab team"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "81842690 (Updated) / 63676749 (Old)",
        password: "Free copy (Updated) / 123654 (Old)",
        length: "1 minute and 14 seconds",
        youtubeId: "IKQwBwYEoqE",
        progress: []
    },
    {
        name: "Vehemance",
        host: "Madison Yuko",
        creators: ["Madison Yuko", "Xolarzz", "Snowdrift", "Arax", "Duke", "Pepsiako", "Zeroya", "Hyperdementia", "Crowlley", "WatchPiggy", "Not", "SakuraFX"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "96572223",
        password: "Unconfirmed / Not publicly listed",
        length: "2 minutes and 26 seconds",
        youtubeId: "sMGJbKaVsYw",
        progress: []
    },
    {
        name: "WRATH",
        host: "Inex",
        creators: ["Cherry Team", "Inex", "Spmmia", "Winter", "Ivashka", "Pesll", "Zababno", "Bratki", "Dashhinoby", "Acvan", "Owly", "Catarsis", "Rinty", "Matrisix", "Goldcat", "Anton2282", "Axon", "Iten47", "Panvie", "Dimonchik"],
        verifier: "Open verification",
        status: "Upcoming",
        id: "Unlisted / Private",
        password: "N/A",
        length: "~5 minutes and 3 seconds",
        youtubeId: "5l21Fiqjgk0",
        progress: []
    }
];
