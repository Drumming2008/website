let musicCategories = [
    {
        name: "Large Ensemble",
        id: "large"
    },
    {
        name: "Chamber/Small Ensemble",
        id: "chamber"
    },
    {
        name: "Choral",
        id: "choral"
    },
    {
        name: "Jazz Band/Steel Drums",
        id: "jazz"
    }
]

let musicSubcategories = [
    {
        name: "SATB",
        id: "satb",
        parent: "choral"
    },
    {
        name: "SSAA",
        id: "ssaa",
        parent: "choral"
    },
    {
        name: "TTBB",
        id: "ttbb",
        parent: "choral"
    },
    {
        name: "Jazz",
        id: "jazz",
        parent: "jazz"
    },
    {
        name: "Steel Drums",
        id: "steel drums",
        parent: "jazz"
    },
    {
        name: "Arrangements",
        id: "arrangements",
        parent: "jazz"
    }
]

let musicData = [
    {
        title: "Landscapes",
        instr: "String Quartet",
        year: 2026,
        cat: "chamber",
        video: '<iframe width="560" height="315" src="https://www.youtube.com/embed/OTOA83ry3iY?si=nN9AZi-yNI8xl2rW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        desc: "“Landscapes” is a piece for string quartet that I originally composed for a summer program at Boston Conservatory at Berklee. I liked the themes in the original score, but had ideas for improving it and adding to it. In this piece, I wanted to experiment with something different and used some aleatoric pizzicato that sounds a bit like rain. Because I haven’t often used extended techniques in my compositions, I thought it would be interesting to combine the aleatoric pizzicato with more traditional melody. The melody almost floats on top of the harmony, which sits almost static, or changes slowly at random times. I hope the listener will experience the different landscapes that the same theme is shown in during the piece."
    },
    {
        title: "Turbulence",
        instr: "String Trio",
        year: 2024,
        cat: "chamber",
        video: '<iframe width="560" height="315" src="https://www.youtube.com/embed/IAuHp4EYSzo?si=tuEscE6vXNkufdA_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
        title: "Clarinet Vibes",
        instr: "Clarinet, Vibraphone",
        year: 2025,
        cat: "chamber",
        video: '<iframe width="560" height="315" src="https://www.youtube.com/watch?v=QqsXdehLgMA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
        title: "Binary Rhythms",
        instr: "Percussion Trio",
        year: 2025,
        cat: "chamber",
        desc: "My inspiration for this piece was to write something engaging, while not heavily relying on melody and harmony. With the nature of percussion being closely tied to rhythm more so than pitch, this piece seemed like the perfect time to try taking a diﬀerent approach than I normally do. I start oﬀ the piece with just a single repeated rhythm, giving the listener something to grab onto as a theme throughout the piece, even though it isn’t melodic. Later on, I do introduce pitched instruments, although my approach to using them was more as color than as specific notes or chords in a key. I hope that this piece accomplishes the goal of creating an interesting experience for the listener that highlights rhythm."},
    {
        title: "Deely Stan",
        instr: "Steel Drum Band",
        year: 2023,
        cat: "jazz",
        subcat: "steel drums",
        video: '<iframe width="560" height="315" src="https://www.youtube.com/embed/3S0DxOIJGFM?si=l9bTNMZujM8EW8Bk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
        title: "Flow State",
        instr: "Big Band",
        year: 2026,
        cat: "jazz",
        subcat: "jazz",
        video: '<iframe width="560" height="315" src="https://www.youtube.com/embed/EhwkGPrOooY?si=KvZj-JkYCe5mKsid" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
        title: "For the Beauty of the Earth",
        instr: "TTBB Choir divisi",
        time: 4,
        year: 2025,
        cat: "choral",
        subcat: "ttbb",
        tags: ["ttbb"],
        video: '<iframe width="560" height="315" src="https://www.youtube.com/embed/bfz72TKPpC0?si=AK41WPffoZDAO7BF" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        desc: "“For the Beauty of the Earth” is a TTBB choral piece, based on a Christian hymn of the same name. With my choir, Ragazzi Boys Chorus, I’ve sung two diﬀerent settings of “For the Beauty of the Earth” by other composers, and I was drawn to the lyrics. The structure of the poem has multiple stanzas that all finish with “Lord of all….” Using this structure, I created a build-up throughout the piece, where each verse is diﬀerent or bigger than the previous verse, starting with just one part singing the words, and culminating with every part singing in counterpoint.",
        score: "For the Beauty of the Earth - Full Score_watermarked"
    },
    {
        title: "For the Beauty of the Earth",
        instr: "SSAA Choir divisi",
        time: 4,
        year: 2025,
        cat: "choral",
        subcat: "ssaa",
        tags: ["ssaa"],
        id: "for-the-beauty-of-the-earth-2"
    },
    {
        title: "The Lonely Bird",
        instr: "SATB Choir",
        year: 2025,
        cat: "choral",
        subcat: "satb",
        tags: ["satb"],
        desc: "“The Lonely Bird” is a piece based on the poem “Twilight” by Pulitzer Prize-winning American poet Sara Teasdale. It symbolizes the feeling of loneliness through the falling spring rain and the repetitious calling of a lonely bird. Through my music, I tried to show the duality of the intense emotion behind the heart’s calling through changing tonality, but also the stagnation of loneliness in the falling rain by staying within a confined tonal space.",
        score: "The Lonely Bird - Full Score_watermarked"
    },
    {
        title: "Ave Maria",
        instr: "SATB Choir divisi",
        time: 3.5,
        year: 2026,
        cat: "choral",
        subcat: "satb",
        tags: ["satb"],
        score: "Ave Maria - Full Score_watermarked"
    },
    {
        title: "Rain Music",
        instr: "SATB Choir divisi",
        year: 2024,
        cat: "choral",
        subcat: "satb",
        tags: ["satb"],
    },
    {
        title: "Human Nature Feels",
        instr: "SATB Choir divisi",
        year: 2026,
        cat: "choral",
        subcat: "satb",
        tags: ["satb"],
        score: "Human Nature Feels - Full Score_watermarked"
    },
    {
        title: "The Lonely Bird",
        id: "the-lonely-bird-2",
        instr: "TTBB Choir",
        year: 2025,
        cat: "choral",
        subcat: "ttbb",
        tags: ["ttbb"],
        desc: "“The Lonely Bird” is a piece based on the poem “Twilight” by Pulitzer Prize-winning American poet Sara Teasdale. It symbolizes the feeling of loneliness through the falling spring rain and the repetitious calling of a lonely bird. Through my music, I tried to show the duality of the intense emotion behind the heart’s calling through changing tonality, but also the stagnation of loneliness in the falling rain by staying within a confined tonal space.",
        score: "The Lonely Bird TTBB - Full Score_watermarked"
    },
    {
        title: "The Bells",
        instr: "TTBarBB Choir",
        year: 2026,
        cat: "choral",
        subcat: "ttbb",
        tags: ["ttbb"]
    },
    {
        title: "Reggae for My Baby",
        instr: "Steel Drum Band",
        year: 2025,
        cat: "jazz",
        subcat: "steel drums",
        subcat: "arrangements",
        composer: "Robert Greenidge",
        score: "Reggae for My Baby Full Score - Full Score_watermarked"
    },
    {
        title: "The Ministry of Rhythm",
        instr: "Steel Drum Band and Singer",
        year: 2025,
        cat: "jazz",
        subcat: "arrangements",
        composer: "David Rudder",
        score: "The Ministry of Rhythm Finished - Full Score_watermarked"
    },
    {
        title: "Orchestral Storm",
        instr: "Orchestra",
        time: 3,
        year: 2026,
        cat: "large"
    }
]

let newMusicData = {}
for (let i of musicData) {
    newMusicData[i.id || i.title.toLowerCase().replaceAll(" ", "-")] = i
}

musicData = newMusicData
