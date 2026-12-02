/* ============ ACT 6 · THE KING ARRIVES: new Story lessons and question pools ============
   Existing lessons 1–10 (01-icons.js) cover the birth (with the Annunciation added by pool), baptism and
   "Lamb of God", calling the Twelve, the Sermon on the Mount, signs, parables, the "I am" sayings,
   the Last Supper, the cross and burial, and the resurrection.
   New lessons (ids 1601–1606) fill the remaining can't-miss beats:
   1601 The Word Became Flesh (after 1) · 1602 Nicodemus, John 3:16 (after 5) ·
   1603 Peter's confession and the Transfiguration (after 6) · 1604 The triumphal entry (after 7) ·
   1605 Gethsemane and the arrest (after 8) · 1606 The Great Commission and the Ascension (after 10).
   Jesus is never drawn: the art uses light, the dove, the Lamb, palm, bread and cup, the cross, the empty tomb. */
{
  /* ---------- 1601 · The Word Became Flesh ---------- */
  addStoryLesson('jesus', 1, { id: 1601, title: "The Word Became Flesh", sub: "John’s Christmas: the Light comes into the world", verses: ["John 1:14"], items: [
    mc("How does John’s Gospel begin?", ["“In the beginning was the Word”", "With the family tree of Jesus", "With a note to Theophilus", "With John baptizing in the wilderness"], "John 1:1. Matthew opens with a family tree (Matthew 1:1), Luke with a note to Theophilus (Luke 1:3), and Mark with John the Baptist (Mark 1:1–4). John starts before creation."),
    forKids(mc("In John 1, who is “the Word”?", ["Jesus", "Moses", "John the Baptist"], "John 1:14, 17. The Word who “became flesh” is Jesus Christ, God’s Son.")),
    tf("John 1:3 says some things were made without the Word.", false, "False. John 1:3: “Through Him all things were made, and without Him nothing was made that has been made.”"),
    forKids(mc("What does John say shines in the darkness?", ["The Light", "A star", "A lamp"], "John 1:5: “The Light shines in the darkness, and the darkness has not overcome it.”")),
    forKids(tf("John the Baptist was the Light.", false, "John 1:8: “He himself was not the Light, but he came to testify about the Light.”")),
    mcN("What does “the Word became flesh” mean?", ["God the Son became a real human being", "God only pretended to look human", "A good man slowly became God", "The Bible was written on paper"], "John 1:1, 14. The One who “was God” took on real human life. He was fully God and fully man.",
      ["John says He truly became flesh. He was hungry, tired and wept (John 4:6; 11:35).", "John 1:1 says the Word already “was God” in the beginning. He did not become God.", "“The Word” here is a Person who “made His dwelling among us” (John 1:14), not a book."]),
    forKids(mc("Who gets the right to become children of God?", ["Those who receive Jesus and believe", "Only people born in Israel", "People who never make mistakes"], "John 1:12–13: “to those who believed in His name, He gave the right to become children of God.”")),
    forAdults(deep(2, mc("“Made His dwelling” can mean “pitched His tent.” Which Old Testament tent does it recall?", ["The tabernacle, where God’s glory dwelt", "Abraham’s tent by the oaks of Mamre", "The tents of the shepherds near Bethlehem", "Jacob’s tent pitched near Bethel"], "John 1:14; Exodus 40:34. God’s glory once filled the tabernacle. Now John says, “We have seen His glory” in Jesus."))),
    forAdults(deep(3, whereJesus("John 1:1 echoes Genesis 1:1, “In the beginning.” What is John saying about Jesus?", ["He was already there at creation, as God", "He was the first thing God created", "He was an angel at creation", "He began when He was born in Bethlehem"], "John 1:1–3; Genesis 1:1; Colossians 1:16–17: “He is before all things, and in Him all things hold together.”"))),
    forAdults(deep(3, objQ("“John calls Jesus a great teacher, but never God.”", "How does John 1 answer that?", ["“The Word was God,” and the Son is “Himself God”", "John only ever calls Him a prophet or rabbi", "John says He was one god among many gods", "John never says who the Word really is"], "John 1:1, 18. John ends his Gospel the same way, with Thomas saying, “My Lord and my God!” (John 20:28)."))),
    forAdults(deep(2, mc("John 1:17 compares Moses and Jesus. What came through Jesus?", ["Grace and truth", "The law", "The prophets", "The temple"], "John 1:17: “For the law was given through Moses; grace and truth came through Jesus Christ.”"))),
    tf("John 1:11 says His own people all received Him gladly.", false, "False. John 1:11: “He came to His own, and His own did not receive Him.” But many did, and became God’s children (1:12)."),
    deep(2, order("Put John 1 in order, as John tells it.", ["The Word is with God in the beginning", "All things are made through Him", "The true Light comes into the world", "The Word becomes flesh"], "John 1:1–3, 9, 14.")),
    forKids(mc("When the Word lived among us, what did people see?", ["His glory", "His crown", "His army"], "John 1:14: “We have seen His glory, the glory of the one and only Son from the Father.”")),
    forAdults(deep(3, explainQ("A friend asks why Christmas matters so much. Which answer fits John 1?", ["God came near in person, so we could see and know Him", "It is the day God began to exist", "It shows God needed to learn about people", "It matters only as a nice tradition"], "John 1:14, 18. God did not just send a message. The Son came Himself and “made Him known.”"))),
    mcN("No one has ever seen God. How has God been made known?", ["The one and only Son has made Him known", "Only through dreams in the night", "Through the stars and the sky", "Through the priests in the temple"], "John 1:18; 14:9: “Anyone who has seen Me has seen the Father.”",
      ["God did speak in dreams at times, but John says the Son is the full answer (John 1:18).", "Creation shows God’s power, but John points to a Person (John 1:18).", "The priests served God, but only the Son is “at the Father’s side” (John 1:18)."]),
    blank("John 1:14", ["flesh", "dwelling", "glory"], ["spirit", "temple", "power"]),
    build("John 1:14"),
  ] }, {
    read: { ref: "John 1:1–18", book: "John", why: "John’s Christmas story starts before time: the Word who made everything comes to live among us." },
    respond: { q: "God did not stay far away. He came near in Jesus, full of grace and truth. Where do you need to know He is near this week?", pray: ["Jesus, the Light of the world", "A dark place in your life", "Receiving Him again"], acts: ["Light a candle at dinner and read John 1:1–5", "Tell someone why Christmas is about God coming near", "Read John 1:14 each morning this week"] },
    verses: { "John 1:14": "The Word became flesh and made His dwelling among us. We have seen His glory, the glory of the one and only Son from the Father, full of grace and truth." },
  });
  addPool(1601, [
    forKids(tf("In John 1, the darkness could not overcome the Light.", true, "John 1:5: “The Light shines in the darkness, and the darkness has not overcome it.”")),
    forKids(mc("Who did God send to tell people about the Light?", ["John the Baptist", "Peter", "Moses"], "John 1:6–7: “There came a man who was sent from God. His name was John. He came as a witness to testify about the Light.”")),
    forAdults(deep(2, mc("Isaiah promised “a great light” for people in darkness. How does John 1 pick this up?", ["Jesus is the true Light coming into the world", "John the Baptist is that light", "The star of Bethlehem is that light", "The temple lamp is that light"], "Isaiah 9:2; John 1:9: “The true Light, who gives light to everyone, was coming into the world.”"))),
    forAdults(deep(3, mc("Colossians 1:16 and Hebrews 1:2 agree with John 1:3. On what?", ["All things were made through the Son", "The Son was created first", "Angels made the world", "The world made itself"], "John 1:3; Colossians 1:16: “All things were created through Him and for Him”; Hebrews 1:2: “through whom He made the universe.”"))),
    tf("John 1:10 says the world recognized Him at once.", false, "False. John 1:10: “though the world was made through Him, the world did not recognize Him.”"),
  ]);

  /* ---------- Lesson 1 · The Birth of Jesus (also the Annunciation) ---------- */
  addPool(1, [
    forKids(mc("Which angel visited Mary?", ["Gabriel", "Michael", "Zechariah"], "Luke 1:26–27. God sent the angel Gabriel to Nazareth. Zechariah was a priest, the father of John the Baptist.")),
    forKids(mc("In which town did Mary live when the angel came?", ["Nazareth", "Bethlehem", "Jericho"], "Luke 1:26–27. Gabriel came “to a town in Galilee called Nazareth.”")),
    forKids(tf("Mary answered the angel, “I am the Lord’s servant.”", true, "Luke 1:38: “I am the Lord’s servant,” Mary answered. “May it happen to me according to your word.”")),
    forKids(mc("Where did Mary lay baby Jesus?", ["In a manger", "In a cradle", "In a basket"], "Luke 2:7. A manger is a feeding trough for animals. There was no room for them in the inn.")),
    forKids(mc("What did the angels say to the shepherds in praise?", ["“Glory to God in the highest”", "“Holy, holy, holy”", "“Hosanna in the highest”"], "Luke 2:14: “Glory to God in the highest, and on earth peace to men on whom His favor rests!”")),
    mc("Why did Joseph and Mary go to Bethlehem?", ["A census ordered by Caesar Augustus", "To visit Mary’s relative Elizabeth", "To escape from King Herod’s soldiers", "To keep the Passover feast there"], "Luke 2:1–5. Everyone went to his own town to register, and Joseph was from the line of David, whose town was Bethlehem."),
    tf("The angel told Mary, “No word from God will ever fail.”", true, "Luke 1:37. Gabriel pointed to Elizabeth, who was expecting a baby in her old age."),
    deep(2, mc("What did Mary do with all that the shepherds said?", ["Treasured it and pondered it in her heart", "Told the whole town about the angels", "Wrote it all down on a scroll", "Asked the priests what it meant"], "Luke 2:19: “But Mary treasured up all these things and pondered them in her heart.”")),
    forAdults(deep(2, mc("Gabriel said Mary’s Son would have the throne of His father David. Which promise is that?", ["God’s covenant with David of a forever King", "God’s promise of land to Abraham", "The law given at Sinai", "The rainbow promise to Noah"], "Luke 1:32–33; 2 Samuel 7:16: “your throne will be established forever.”"))),
    forAdults(deep(3, mc("Mary asked, “How can this be, since I am a virgin?” What did the angel answer?", ["The Holy Spirit would come upon her", "Joseph would be the father", "She would have to wait many years", "She should ask the priests"], "Luke 1:34–35: “The Holy Spirit will come upon you… So the Holy One to be born will be called the Son of God.”"))),
    forAdults(deep(2, mc("Matthew links the virgin birth to the name “Immanuel.” What does it mean?", ["God with us", "The LORD saves", "Prince of Peace", "Son of David"], "Matthew 1:23, quoting Isaiah 7:14: “they will call Him Immanuel” (which means, “God with us”)."))),
    forAdults(deep(3, whereJesus("The Magi asked for the One “born King of the Jews.” Why did that disturb Herod?", ["Herod was king and saw a rival", "Herod disliked visitors from the east", "Herod wanted their gifts", "Herod feared the star"], "Matthew 2:2–3, 16. Herod clung to his throne. Jesus is the true King the prophets promised (Micah 5:2; Matthew 2:6)."))),
    deep(2, order("Put Matthew’s account in order.", ["An angel speaks to Joseph in a dream", "Jesus is born in Bethlehem", "The Magi bring gifts to the house", "The family escapes to Egypt"], "Matthew 1:20–2:14.")),
  ]);

  /* ---------- Lesson 2 · Baptism and Temptation (also “the Lamb of God”) ---------- */
  addPool(2, [
    forKids(mc("What did John the Baptist eat?", ["Locusts and wild honey", "Bread and fish", "Figs and dates"], "Matthew 3:4: “His food was locusts and wild honey.”")),
    forKids(mc("What did John the Baptist wear?", ["Camel’s hair with a leather belt", "A purple robe", "A priest’s white linen"], "Matthew 3:4. His clothes were like the prophet Elijah’s (2 Kings 1:8).")),
    forKids(mc("When John saw Jesus coming, he said, “Look, the ___ of God!”", ["Lamb", "Lion", "King"], "John 1:29: “Look, the Lamb of God, who takes away the sin of the world!”")),
    forKids(tf("John said he was not worthy to carry Jesus’ sandals.", true, "Matthew 3:11: “after me will come One more powerful than I, whose sandals I am not worthy to carry.”")),
    forKids(deep(2, mc("Why did John first try to stop Jesus from being baptized?", ["He needed Jesus to baptize him", "The river was too cold that day", "The priests told him not to"], "Matthew 3:14: “I need to be baptized by You, and do You come to me?”"))),
    mc("What was John’s message in the wilderness?", ["“Repent, for the kingdom of heaven is near”", "“Build a new temple for the LORD”", "“Rise up now and fight the Romans”", "“Go back to the land of Egypt”"], "Matthew 3:1–2. He was getting people ready for the King."),
    tf("After the temptations, the devil stayed and kept arguing with Jesus.", false, "False. Matthew 4:11: “Then the devil left Him, and angels came and ministered to Him.”"),
    forAdults(deep(3, whereJesus("John called Jesus “the Lamb of God, who takes away the sin of the world.” What did that recall?", ["The lambs offered to God, like the Passover lamb", "A lamb kept as a pet in the temple", "The lambs Abel looked after", "A title given to gentle, kind teachers"], "John 1:29; Exodus 12:13; Isaiah 53:7: “He was led like a lamb to the slaughter.” Jesus would die in the place of sinners."))),
    forAdults(deep(2, mc("Which prophet described John as “a voice of one calling in the wilderness”?", ["Isaiah", "Jeremiah", "Malachi", "Daniel"], "Matthew 3:3, quoting Isaiah 40:3: “Prepare the way for the Lord.”"))),
    forAdults(deep(3, mcN("Jesus had no sin. Why was He baptized?", ["To “fulfill all righteousness” and stand with sinners", "Because He needed to repent of His sins", "To become God’s Son at that moment", "To start a new religion, separate from Israel’s"], "Matthew 3:15; Hebrews 4:15. He was “without sin,” yet He took His place beside sinners, as He later would on the cross.",
      ["Hebrews 4:15 says He was “without sin,” so He had nothing to repent of.", "The Father’s voice says He already is “My beloved Son” (Matthew 3:17).", "Jesus came to fulfill God’s promises, not start something unrelated (Matthew 5:17)."]))),
    forAdults(deep(2, mc("In the last temptation, what did the devil offer Jesus?", ["All the kingdoms of the world", "Bread made from the desert stones", "A rescue by angels from the temple top", "A seat in the temple"], "Matthew 4:8–10. Jesus answered, “Worship the Lord your God and serve Him only.”"))),
    forAdults(deep(2, whereJesus("Hebrews says Jesus was tempted in every way, yet without sin. Why does that help us?", ["He understands our weakness and gives grace", "It shows temptation is not really real", "It means He gave in to sin only once", "It means we will never be tempted again"], "Hebrews 4:15–16: “Let us then approach the throne of grace with confidence… to help us in our time of need.”"))),
  ]);

  /* ---------- Lesson 3 · Calling the Twelve (and “the kingdom of God is near”) ---------- */
  addPool(3, [
    forKids(mc("What were James and John doing when Jesus called them?", ["Mending their nets in a boat", "Counting coins", "Looking after sheep"], "Mark 1:19.")),
    forKids(tf("James and John brought their father Zebedee along to follow Jesus.", false, "False. Mark 1:20: “they left their father Zebedee in the boat with the hired men and followed Him.”")),
    forKids(mc("Who brought his brother Simon to Jesus?", ["Andrew", "Philip", "John"], "John 1:40–42. Andrew said, “We have found the Messiah.”")),
    forKids(mc("After a huge catch of fish, Peter said, “Go away from me, Lord, for I am…”", ["a sinful man", "too busy", "very tired"], "Luke 5:8. Jesus answered, “Do not be afraid. From now on you will catch men” (Luke 5:10).")),
    forKids(tf("Judas Iscariot was one of the twelve apostles.", true, "Mark 3:19 lists him last: “Judas Iscariot, who betrayed Jesus.”")),
    mc("What did Jesus preach when He began in Galilee?", ["“The kingdom of God is near. Repent and believe”", "“Build a new temple in Jerusalem”", "“Keep all the traditions of the elders”", "“Wait for another prophet to come”"], "Mark 1:14–15: “The time is fulfilled… and the kingdom of God is near. Repent and believe in the gospel!”"),
    mc("Jesus told Peter that from now on he would catch…", ["men", "bigger fish", "treasure", "nothing at all"], "Luke 5:10. Peter would bring people to Jesus."),
    forAdults(deep(2, mc("Jesus said “the time is fulfilled.” What time had come?", ["The time God promised for His kingdom", "The end of the Roman Empire", "The start of the barley harvest season", "The yearly feast of the Passover"], "Mark 1:15; Galatians 4:4: “when the time had fully come, God sent His Son.”"))),
    forAdults(deep(2, mc("Why did Jesus appoint the Twelve, according to Mark 3:14?", ["To be with Him and be sent to preach", "To run the temple in Jerusalem", "To collect taxes for the Romans", "To keep the pushing crowds away"], "Mark 3:14: “He appointed twelve of them… to accompany Him, to be sent out to preach.”"))),
    forAdults(deep(3, mc("Jesus chose Matthew the tax collector and Simon the Zealot. Why is that striking?", ["A tax collector and a Zealot were natural enemies", "They were brothers from the same family", "Both were priests serving in the temple", "Both had been fishermen on Galilee"], "Mark 3:18; Matthew 9:9. Tax collectors worked with Rome. Zealots wanted Rome gone. Jesus made them one team."))),
    forAdults(deep(3, explainQ("A friend says, “I’m not good enough to follow Jesus.” What does Peter’s call show?", ["Jesus calls sinners who know they need Him", "Only the best people are chosen", "You must clean up your life first", "Fishermen were holier than others"], "Luke 5:8–10; Mark 2:17: “I have not come to call the righteous, but sinners.”"))),
  ]);

  /* ---------- Lesson 4 · The Sermon on the Mount ---------- */
  addPool(4, [
    forKids(mc("Where did Jesus sit down to teach this sermon?", ["On a mountain", "In a boat", "In the temple"], "Matthew 5:1: “He went up on the mountain and sat down.”")),
    forKids(mc("“Blessed are the peacemakers, for they will be called…”", ["sons of God", "kings of the earth", "great teachers"], "Matthew 5:9.")),
    forKids(mc("Jesus said to look at the birds. Who feeds them?", ["Your heavenly Father", "The farmers", "The king"], "Matthew 6:26: “Are you not much more valuable than they?”")),
    forKids(tf("Jesus said, “Love your enemies and pray for those who persecute you.”", true, "Matthew 5:44.")),
    forKids(mc("“Ask, and it will be given to you; seek, and you will…”", ["find", "wait", "lose"], "Matthew 7:7.")),
    mc("Instead of worrying, Jesus said to seek first…", ["the kingdom of God and His righteousness", "a good job and a comfortable home", "the praise and approval of others", "the approval of the priests and elders"], "Matthew 6:33."),
    tf("Jesus said you can serve both God and money if you are careful.", false, "False. Matthew 6:24: “No one can serve two masters… You cannot serve both God and money.”"),
    deep(2, mc("Jesus spoke of a narrow gate. Where does the narrow way lead?", ["To life", "To the temple", "To riches", "To the sea"], "Matthew 7:13–14: “small is the gate and narrow the way that leads to life.”")),
    forAdults(deep(2, mc("Where does Jesus tell us to store up treasure, and why?", ["In heaven, because your heart follows your treasure", "On earth, so we are ready for hard times", "In the temple, to support the priests", "Nowhere, because owning things is sin"], "Matthew 6:19–21: “For where your treasure is, there your heart will be also.”"))),
    forAdults(deep(3, mcN("Jesus said He did not come to abolish the Law. What did He say instead?", ["He came to fulfill it", "He came to add to it", "He came to replace Moses", "He came to soften it"], "Matthew 5:17: “I have not come to abolish them, but to fulfill them.”",
      ["He didn’t add rules; He went to the heart of the Law (Matthew 5:21–22).", "He honored Moses and said not a stroke would pass away (Matthew 5:18).", "He made it deeper, not easier: “Be perfect… as your heavenly Father is perfect” (Matthew 5:48)."]))),
    forAdults(deep(2, mc("Jesus warned against giving and praying “to be seen by men.” What should we do?", ["Give and pray in secret to the Father who sees", "Never give or pray at all", "Pray only in the temple", "Give only when others are watching"], "Matthew 6:1–6."))),
    forAdults(deep(3, objQ("“The Sermon on the Mount is just rules for earning heaven.”", "What does its very first line suggest?", ["It is for the “poor in spirit,” who know their need", "The kingdom goes to the strongest and bravest", "It is meant only for priests and leaders", "It replaces faith with hard human effort"], "Matthew 5:3; Ephesians 2:8–9: “it is by grace you have been saved through faith… not by works.”"))),
    forAdults(deep(2, mc("How did the crowds react when Jesus finished the sermon?", ["Astonished, because He taught with authority", "Bored, because it was long", "Angry, because He broke the law", "Confused, because He spoke Greek"], "Matthew 7:28–29: “He taught as one who had authority, and not as their scribes.”"))),
  ]);

  /* ---------- Lesson 5 · Miracles and Signs ---------- */
  addPool(5, [
    forKids(mc("At the wedding in Cana, what ran out?", ["The wine", "The bread", "The water"], "John 2:3.")),
    forKids(mc("What did Mary tell the servants at the wedding?", ["“Do whatever He tells you”", "“Go home now”", "“Bring more cups”"], "John 2:5.")),
    forKids(mc("Who had five barley loaves and two small fish?", ["A boy", "An old man", "A soldier"], "John 6:9. Andrew brought him to Jesus.")),
    forKids(mc("What was Jesus doing when the storm hit the boat?", ["Sleeping on a cushion", "Fishing with Peter", "Rowing hard"], "Mark 4:38.")),
    forKids(tf("Jesus calmed the storm by telling the disciples to row harder.", false, "False. Mark 4:39. Jesus rebuked the wind and said to the sea, “Silence! Be still!” And it was perfectly calm.")),
    forKids(mc("What did Jesus call out at Lazarus’s tomb?", ["“Lazarus, come out!”", "“Wake up, my friend!”", "“Rise and walk!”"], "John 11:43–44. The man who had been dead came out.")),
    mc("After the storm stopped, what did the disciples ask?", ["“Who is this, that even the wind and the sea obey Him?”", "“Why didn’t He wake up and help us sooner?”", "“Can we please turn around and go home now?”", "“Was this whole storm only a bad dream?”"], "Mark 4:41."),
    forAdults(deep(2, mc("After the feeding of the 5,000, what did the people begin to say?", ["“Truly this is the Prophet who is to come”", "“This man is Elijah, come back to us”", "“This is only a clever magician”", "“This is John the Baptist, risen”"], "John 6:14."))),
    forAdults(deep(2, mc("Jesus used six stone jars meant for washing rites. What might the new wine picture?", ["Jesus bringing something better than the old rites", "That the old stone jars were worthless", "That ceremonial washing was sinful", "That weddings should be held in the temple"], "John 2:6–11; 1:17. The sign “revealed His glory, and His disciples believed in Him.”"))),
    forAdults(deep(3, whereJesus("After feeding the crowd, Jesus said, “I am the bread of life.” What earlier bread did He point to?", ["The manna God gave Israel in the wilderness", "The bread Abraham served his visitors", "The bread Elijah baked", "Joseph’s grain in Egypt"], "John 6:31–35: “it was not Moses who gave you the bread from heaven, but it is My Father who gives you the true bread from heaven.”"))),
    forAdults(deep(3, mc("Jesus told Martha, “I am the resurrection and the life.” How did she answer?", ["“I believe that You are the Christ, the Son of God”", "“Lord, I do not understand what You mean”", "“Only God Himself can raise the dead”", "“Let us wait until the priests arrive”"], "John 11:25–27."))),
    forAdults(deep(2, mc("Jesus wept at Lazarus’s tomb, then raised him. What do both show?", ["He shares our grief and has power over death", "He was unsure whether He could help", "He wept only so people would see", "Death did not really matter to Him"], "John 11:35–36, 43–44. “See how He loved him!”"))),
  ]);

  /* ---------- 1602 · Born Again: Nicodemus ---------- */
  addStoryLesson('jesus', 5, { id: 1602, title: "Born Again", sub: "Nicodemus, a night visit and God’s great love", verses: ["John 3:16"], items: [
    forKids(mc("When did Nicodemus come to see Jesus?", ["At night", "At noon", "At dawn"], "John 3:2: “He came to Jesus at night.”")),
    mc("Who was Nicodemus?", ["A Pharisee and a leader of the Jews", "A Roman soldier", "A fisherman from Galilee", "A tax collector"], "John 3:1."),
    forKids(mc("Jesus said no one can see God’s kingdom unless he is born…", ["again", "rich", "in Jerusalem"], "John 3:3: “no one can see the kingdom of God unless he is born again.”")),
    tf("Nicodemus thought Jesus meant being born from his mother a second time.", true, "John 3:4: “Can he enter his mother’s womb a second time to be born?”"),
    mcN("What did Jesus mean by being “born again”?", ["A new life given by the Spirit of God", "Starting over with better habits", "Being born again as a baby", "Joining the right family"], "John 3:5–8; 1:12–13. New birth is God’s work: “born of the Spirit.”",
      ["Better habits are good, but Jesus said this birth comes from the Spirit (John 3:6).", "That was Nicodemus’s mistake (John 3:4). Jesus meant a spiritual birth.", "John 1:13 says God’s children are born “not of blood… but born of God.”"]),
    forKids(mc("Jesus compared the Spirit to what?", ["The wind", "A river", "A fire"], "John 3:8: “The wind blows where it wishes… So it is with everyone born of the Spirit.”")),
    forAdults(deep(2, whereJesus("Jesus mentioned Moses lifting up a snake. How is that like Jesus?", ["He would be lifted up, and all who look in faith live", "He would heal snakebites in Israel", "He would drive the snakes out of the desert", "He would lead Israel through the wilderness"], "John 3:14–15; Numbers 21:8–9: “If anyone who was bitten looked at the bronze snake, he would live.”"))),
    forKids(mc("In John 3:16, why did God give His Son?", ["Because He loved the world", "Because people were good", "Because He was angry"], "John 3:16: “For God so loved the world that He gave His one and only Son.”")),
    tf("John 3:17 says God sent His Son to condemn the world.", false, "John 3:17: “God did not send His Son into the world to condemn the world, but to save the world through Him.”"),
    forAdults(deep(3, objQ("“A loving God would never condemn anyone.”", "What does John 3:17–18 say?", ["The Son came to save; unbelievers stay condemned", "No one will ever be condemned by God", "Everyone is condemned no matter what they do", "Only good people will escape condemnation"], "John 3:17–18. The Son came to rescue. “Whoever believes in Him is not condemned.”"))),
    forAdults(deep(3, explainQ("How would you sum up John 3:16 for a friend?", ["God gave His Son, and all who trust Him have eternal life", "God loves good people and rewards them with heaven", "Try your very best and you will go to heaven", "Everyone goes to heaven in the end, whatever they believe"], "John 3:16; Ephesians 2:8–9: “it is by grace you have been saved through faith… it is the gift of God.”"))),
    mc("In John 3:19, what did people love instead of the Light?", ["The darkness", "The law", "The temple", "Their families"], "John 3:19: “men loved the darkness rather than the Light because their deeds were evil.”"),
    forAdults(deep(2, mc("Jesus called Nicodemus “Israel’s teacher.” Why is that surprising here?", ["Even a top teacher didn’t understand new birth", "Nicodemus had never read the Scriptures", "Nicodemus was not Jewish", "Teachers were not allowed to speak to Jesus"], "John 3:9–10. Knowing a lot is not the same as being born of the Spirit."))),
    deep(2, order("Put Nicodemus’s story in order.", ["He comes to Jesus at night", "He speaks up for Jesus among the Pharisees", "He brings spices to bury Jesus"], "John 3:2; 7:50–51; 19:39.")),
    forKids(tf("Nicodemus never had anything to do with Jesus again.", false, "False. Nicodemus spoke up for Jesus (John 7:50–51) and later helped bury Him, bringing about seventy-five pounds of myrrh and aloes (John 19:39–40).")),
    mc("What did Nicodemus say showed Jesus came from God?", ["The signs He was doing", "His family line", "His fine clothes", "The crowds following Him"], "John 3:2: “no one could perform the signs You are doing if God were not with him.”"),
    blank("John 3:16", ["loved", "Son", "believes"], ["saved", "Spirit", "follows"]),
    build("John 3:16"),
  ] }, {
    read: { ref: "John 3:1–21", book: "John", why: "A leader comes at night, and Jesus tells him about new birth and God’s great love." },
    respond: { q: "Nicodemus came with questions, at night. What question about Jesus would you bring to Him honestly today?", pray: ["God who so loved the world", "Your honest questions", "New life by His Spirit"], acts: ["Write John 3:16 with your own name in it", "Ask God one honest question in prayer", "Share John 3:16 with someone this week"] },
    verses: { "John 3:16": "For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life." },
  });
  addPool(1602, [
    forKids(mc("What does God give to everyone who believes in His Son?", ["Eternal life", "A big house", "A new name"], "John 3:16: “everyone who believes in Him shall not perish but have eternal life.”")),
    forKids(tf("Jesus told Nicodemus, “You must be born again.”", true, "John 3:7: “Do not be amazed that I said, ‘You must be born again.’”")),
    forAdults(deep(3, mc("Jesus said, “born of water and the Spirit.” Which Old Testament promise does this echo?", ["Ezekiel’s promise of clean water and a new spirit", "Noah’s flood covering the whole earth", "Moses striking the rock to bring water", "Jonah’s three days in the great fish"], "John 3:5; Ezekiel 36:25–27: “I will sprinkle clean water on you… I will give you a new heart and put a new spirit within you.”"))),
    forAdults(deep(2, mc("John 3:16 says “one and only Son.” Where else in John 1 does that phrase appear?", ["John 1:14 and 1:18", "John 1:6", "John 1:29", "John 1:42"], "John 1:14: “the glory of the one and only Son from the Father”; John 1:18: “the one and only Son… has made Him known.”"))),
    tf("John 3:18 says whoever believes in Him is not condemned.", true, "John 3:18: “Whoever believes in Him is not condemned.”"),
  ]);

  /* ---------- Lesson 6 · Parables and the Lost ---------- */
  addPool(6, [
    forKids(mc("In the lost coin story, what did the woman do?", ["Lit a lamp and swept the house", "Borrowed money from a friend", "Gave up looking"], "Luke 15:8: she “does not light a lamp, sweep her house, and search carefully until she finds it?”")),
    forKids(mc("What did the father do when he saw his lost son far away?", ["Ran to him and hugged him", "Locked the door", "Waited for an apology"], "Luke 15:20: “He ran to his son, embraced him, and kissed him.”")),
    forKids(mc("What did the father give his son who came home?", ["The best robe, a ring and sandals", "A broom and a bucket for chores", "A job feeding the pigs again"], "Luke 15:22.")),
    forKids(mc("Who stopped to help the hurt man on the road?", ["A Samaritan", "A priest", "A Levite"], "Luke 10:31–34. The priest and the Levite passed by on the other side.")),
    forKids(tf("Zacchaeus promised to give all his money to the priests.", false, "False. Luke 19:8: “half of my possessions I give to the poor, and if I have cheated anyone, I will repay it fourfold.”")),
    tf("Jesus said heaven rejoices over one sinner who repents.", true, "Luke 15:7: “there will be more joy in heaven over one sinner who repents.”"),
    mc("Why did the Pharisees grumble at the start of Luke 15?", ["Jesus welcomed sinners and ate with them", "Jesus refused to eat with them", "Jesus healed on the Sabbath", "Jesus spoke only in parables"], "Luke 15:1–2: “This man welcomes sinners and eats with them.”"),
    forAdults(deep(2, mc("Why did the older brother refuse to join the party?", ["He was angry his brother was welcomed", "He was sick in bed that day", "He was away on a long trip", "He wanted his own feast first"], "Luke 15:28–30. The father went out and pleaded with him too (15:28)."))),
    forAdults(deep(3, whereJesus("In Luke 15, who is most like the shepherd, the woman and the father?", ["God, and Jesus who came to seek the lost", "The Pharisees and the teachers of the law", "The older brother in the story", "The tax collectors and sinners"], "Luke 15:1–7; 19:10: “For the Son of Man came to seek and to save the lost.”"))),
    forAdults(deep(2, mc("The lawyer asked, “Who is my neighbor?” What did Jesus ask back?", ["Which of the three was a neighbor to the man?", "Which of these men is the greatest of all?", "Who has the most faith in God?", "Who keeps the law best of all?"], "Luke 10:29, 36. Jesus turned the question around: not “who counts?” but “will you be a neighbor?”"))),
    forAdults(deep(3, explainQ("A friend thinks God waits for us to fix ourselves first. Which story answers best?", ["The father running to his returning son", "The wise and foolish builders", "The narrow and wide gates", "The buried talents"], "Luke 15:20–24; Romans 5:8: “While we were still sinners, Christ died for us.”"))),
    forAdults(deep(2, mc("What did Jesus tell the lawyer after the Good Samaritan story?", ["“Go and do likewise”", "“Sell all you have”", "“Follow Me now”", "“You are not far from the kingdom”"], "Luke 10:37."))),
  ]);

  /* ---------- 1603 · Peter’s Confession and the Transfiguration ---------- */
  addStoryLesson('jesus', 6, { id: 1603, title: "“You Are the Christ”", sub: "Peter’s confession and a shining mountain", verses: ["Matthew 16:16"], items: [
    forKids(mc("Jesus asked, “Who do you say I am?” Who answered?", ["Peter", "Thomas", "Judas"], "Matthew 16:15–16: Simon Peter answered, “You are the Christ, the Son of the living God.”")),
    mc("Who did people say Jesus was?", ["John the Baptist, Elijah or a prophet", "A Roman ruler sent from Caesar", "An angel come down from heaven", "A teacher of the law from Jerusalem"], "Matthew 16:13–14."),
    mcN("Who did Jesus say had shown this to Peter?", ["His Father in heaven", "Peter’s own study", "John the Baptist", "The crowds"], "Matthew 16:17: “this was not revealed to you by flesh and blood, but by My Father in heaven.”",
      ["Jesus said it was not “flesh and blood” that showed him (Matthew 16:17).", "John did point to Jesus (John 1:29), but Jesus credits the Father here (Matthew 16:17).", "The crowds were unsure: some said Elijah, some Jeremiah (Matthew 16:14)."]),
    tf("Right after Peter’s confession, Jesus said He would be crowned in Jerusalem.", false, "False. Matthew 16:21. Jesus said He must go to Jerusalem, suffer, be killed “and on the third day be raised to life.”"),
    forKids(mc("When Jesus spoke of dying, what did Peter say?", ["“This shall never happen to You!”", "“I will run away and hide”", "“Let us all go back home”"], "Matthew 16:22.")),
    forAdults(deep(2, mc("Why did Jesus say to Peter, “Get behind Me, Satan!”?", ["Peter urged a path that skipped the cross", "Peter had already betrayed Him", "Peter had stopped praying with Him", "Peter wanted to go home to Galilee"], "Matthew 16:22–23: “you do not have in mind the things of God, but the things of men.”"))),
    mc("What did Jesus say anyone who follows Him must do?", ["Deny himself, take up his cross and follow", "Sell his house and move to Jerusalem", "Keep every tradition of the elders", "Fast every day"], "Matthew 16:24."),
    forKids(mc("Which three disciples went up the mountain with Jesus?", ["Peter, James and John", "Peter, Andrew and Thomas", "Matthew, Philip and Judas"], "Matthew 17:1.")),
    forKids(mc("On the mountain, Jesus’ face shone like…", ["the sun", "the moon", "a candle"], "Matthew 17:2: “His face shone like the sun, and His clothes became as white as the light.”")),
    mc("Which two Old Testament men appeared, talking with Jesus?", ["Moses and Elijah", "Abraham and David", "Noah and Isaiah", "Samuel and Daniel"], "Matthew 17:3."),
    forKids(tf("A voice from the cloud said, “This is My beloved Son… Listen to Him!”", true, "Matthew 17:5.")),
    forAdults(deep(3, mc("Moses and Elijah are often seen as standing for what?", ["The Law and the Prophets", "The priests and the kings", "Israel and Egypt", "The angels and the saints"], "Matthew 17:3; Luke 24:27: “beginning with Moses and all the Prophets, He explained… what was written in all the Scriptures about Himself.”"))),
    forAdults(deep(2, mc("Luke says they spoke about the “departure” Jesus would accomplish at Jerusalem. What was it?", ["His death, rising and return to the Father", "His trip home to Nazareth with friends", "His escape from Herod’s soldiers", "A long journey down to Egypt"], "Luke 9:31. He was heading to Jerusalem to die and rise (Matthew 16:21)."))),
    forAdults(deep(3, explainQ("Peter later wrote about that mountain. What was his point?", ["We saw it ourselves; it was no made-up story", "It was only a dream they all shared", "Only Peter himself saw it happen", "It was a parable, not a real event"], "2 Peter 1:16–18: “we did not follow cleverly devised fables… we were eyewitnesses of His majesty.”"))),
    deep(2, order("Put these moments from Matthew 16–17 in order.", ["Peter says, “You are the Christ”", "Jesus says He must suffer and rise", "Jesus shines on the mountain", "Jesus says to tell no one until He is raised"], "Matthew 16:16–17:9.")),
    forAdults(deep(2, mc("“Christ” translates which Hebrew title?", ["Messiah, the Anointed One", "Rabbi, the Teacher", "Immanuel, God with us", "Hosanna, save us"], "John 1:41: “We have found the Messiah” (which is translated as Christ). Kings were anointed; Jesus is the promised King."))),
    blank("Matthew 16:16", ["Christ", "living"], ["King", "holy", "faithful"]),
    build("Matthew 16:16"),
  ] }, {
    read: { ref: "Matthew 16:13–17:8", book: "Matthew", why: "Peter says who Jesus is, Jesus speaks of the cross, and three friends see His glory." },
    respond: { q: "Jesus asks everyone, “Who do you say I am?” How would you answer Him in your own words today?", pray: ["Jesus, the Christ", "Fear of what following costs", "Listening to Him"], acts: ["Write your own answer to “Who do you say I am?”", "Tell one person who Jesus is to you", "Spend five quiet minutes listening before you pray"] },
    verses: { "Matthew 16:16": "Simon Peter answered, “You are the Christ, the Son of the living God.”" },
  });
  addPool(1603, [
    forKids(tf("Peter offered to build a temple on the mountain.", false, "False. Matthew 17:4. Peter offered three shelters: “one for You, one for Moses, and one for Elijah.”")),
    forKids(mc("When they heard the voice, what did the disciples do?", ["Fell facedown, afraid", "Ran down the hill", "Started to sing"], "Matthew 17:6.")),
    forKids(deep(2, mc("What did Jesus say when He touched the frightened disciples?", ["“Get up. Do not be afraid.”", "“Go home now.”", "“Build the shelters.”"], "Matthew 17:7."))),
    forAdults(deep(2, mc("The voice on the mountain repeats words first heard at Jesus’ baptism. Which?", ["“This is My beloved Son, in whom I am well pleased”", "“Prepare the way for the Lord, make straight paths for Him”", "“Look, the Lamb of God”", "“Peace in heaven”"], "Matthew 3:17; 17:5. Both times the Father speaks about His Son."))),
    tf("Jesus told the three to tell everyone about the vision right away.", false, "False. Matthew 17:9: “Do not tell anyone about this vision until the Son of Man has been raised from the dead.”"),
  ]);

  /* ---------- Lesson 7 · “I Am”: Who Is Jesus? ---------- */
  addPool(7, [
    forKids(mc("Jesus said, “I am the light of the…”", ["world", "temple", "night"], "John 8:12.")),
    forKids(mc("Jesus said, “I am the vine; you are the…”", ["branches", "grapes", "gardeners"], "John 15:5.")),
    forKids(mc("Jesus said, “I am the gate.” Whoever enters through Him will be…", ["saved", "lost", "tired"], "John 10:9.")),
    forKids(tf("Jesus said, “I and the Father are one.”", true, "John 10:30.")),
    forKids(mc("Which disciple asked, “How can we know the way?”", ["Thomas", "Peter", "Judas"], "John 14:5–6. Jesus answered, “I am the way and the truth and the life.”")),
    mc("Jesus said that apart from Him we can do…", ["nothing", "most things", "only small things", "whatever we want"], "John 15:5: “For apart from Me you can do nothing.”"),
    tf("Jesus said whoever follows Him will never walk in the darkness.", true, "John 8:12: “but will have the light of life.”"),
    deep(2, mc("Jesus said the thief comes to steal and destroy. Why did Jesus come?", ["That they may have life in all its fullness", "To set up a kingdom based in Rome", "To judge the whole world harshly", "To reward the strong and the wise"], "John 10:10.")),
    forAdults(deep(3, mc("In Exodus 3:14, what name did God give Moses?", ["“I AM WHO I AM”", "“The Lord of Hosts”", "“The Holy One”", "“The Most High”"], "Exodus 3:14. When Jesus said, “Before Abraham was born, I am!” the crowd picked up stones (John 8:58–59)."))),
    forAdults(deep(3, objQ("“Jesus never claimed to be God. His followers made that up later.”", "Which saying answers this best?", ["“Before Abraham was born, I am!”", "“I am the true vine”", "“Follow Me”", "“I am thirsty”"], "John 8:58–59; 10:30–31. His hearers understood the claim, which is why they picked up stones."))),
    forAdults(deep(2, mc("Philip said, “Lord, show us the Father.” What did Jesus answer?", ["“Anyone who has seen Me has seen the Father”", "“No one can ever see the Father”", "“Look up to heaven”", "“Wait until I return”"], "John 14:8–9."))),
    forAdults(deep(3, explainQ("A friend says, “All roads lead to God.” How does John 14:6 answer kindly?", ["Jesus is the way, open to anyone who comes", "Only people from good families reach God", "No one can ever reach God", "Every religion teaches the same thing"], "John 14:6; 3:16. The way is narrow, but the invitation is wide: “everyone who believes in Him.”"))),
  ]);

  /* ---------- 1604 · The King Rides In ---------- */
  addStoryLesson('jesus', 7, { id: 1604, title: "The King Rides In", sub: "Palm branches and a humble colt", verses: ["Luke 19:38"], items: [
    forKids(mc("What did Jesus ride into Jerusalem?", ["A young donkey", "A horse", "A camel"], "Luke 19:35; John 12:14. Barley’s cousins had a big day! The colt was a young donkey.")),
    mc("Which prophet foretold a humble King riding on a donkey?", ["Zechariah", "Jeremiah", "Jonah", "Ezekiel"], "Zechariah 9:9; Matthew 21:4–5: “See, your King comes to you, gentle and riding on a donkey.”"),
    forKids(mc("What did people spread on the road?", ["Their cloaks and branches", "Gold coins and jewels", "Rose petals and ribbons"], "Luke 19:36; Mark 11:8.")),
    mc("What did the disciples say when asked why they were untying the colt?", ["“The Lord needs it”", "“The king sent us”", "“It belongs to us”", "“The priests asked for it”"], "Luke 19:33–34, just as Jesus had told them (19:31)."),
    forKids(mc("What kind of branches does John say the crowd carried?", ["Palm branches", "Olive branches", "Fig branches"], "John 12:13: “They took palm branches and went out to meet Him.”")),
    deep(2, mc("The crowd shouted “Hosanna!” What does it mean?", ["“Save, please!”", "“Come, Lord”", "“It is finished”", "“God with us”"], "Mark 11:9; Psalm 118:25: “O LORD, save us, we pray.”")),
    tf("When the Pharisees said to quiet the crowd, Jesus told the crowd to hush.", false, "False. Luke 19:39–40. Jesus answered, “if they remain silent, the very stones will cry out.”"),
    forKids(tf("Jesus wept when He saw the city of Jerusalem.", true, "Luke 19:41.")),
    forAdults(deep(2, mcN("Kings at war rode horses. Why did Jesus choose a donkey?", ["To show He is a humble King who brings peace", "Because no horses were left to ride", "To hide quietly from the soldiers", "Because the road up was too steep"], "Zechariah 9:9–10: the King comes “humble and riding on a donkey… He will proclaim peace to the nations.”",
      ["The Gospels show Jesus chose and sent for this colt on purpose (Luke 19:30).", "He rode openly to crowds shouting His praise (Luke 19:37).", "Jesus planned this to fulfill Scripture, not for comfort (Matthew 21:4–5)."]))),
    forAdults(deep(2, mc("“Blessed is He who comes in the name of the Lord” quotes which psalm?", ["Psalm 118", "Psalm 23", "Psalm 51", "Psalm 1"], "Psalm 118:26; Mark 11:9. The same psalm says, “The stone the builders rejected has become the cornerstone” (118:22)."))),
    forAdults(deep(3, mc("Why did Jesus weep over Jerusalem?", ["They missed God’s visit and the way of peace", "He was tired from the long trip", "His friends had left Him alone", "He was afraid of what Pilate would do"], "Luke 19:42–44: “you did not recognize the time of your visitation from God.”"))),
    mc("What did Jesus do in the temple courts after He entered the city?", ["Drove out those who were selling there", "Offered a lamb on the altar", "Read from the scroll of Isaiah", "Crowned Himself king"], "Luke 19:45–46."),
    forAdults(deep(3, whereJesus("Many hoped for a king to defeat Rome. What kind of King was Jesus?", ["A King who came to save by giving His life", "A king who would raise an army", "A king for one short season", "A king who wanted Herod’s palace"], "John 18:36: “My kingdom is not of this world”; Mark 10:45: “to give His life as a ransom for many.”"))),
    deep(2, order("Put Jesus’ arrival in order.", ["Two disciples bring the colt", "The crowd spreads cloaks on the road", "Jesus weeps over the city", "Jesus clears the temple courts"], "Luke 19:29–46.")),
    forKids(mc("Who shouted praises to Jesus in the temple courts?", ["Children", "Soldiers", "Priests"], "Matthew 21:15–16: the children were shouting, “Hosanna to the Son of David!”")),
    mc("John says the disciples understood this day only later. When?", ["After Jesus was glorified", "The very next morning", "Before the Last Supper", "They never did"], "John 12:16."),
    blank("Luke 19:38", ["King", "Peace", "glory"], ["Prophet", "Joy", "honor"]),
    build("Luke 19:38"),
  ] }, {
    read: { ref: "Luke 19:28–44", book: "Luke", why: "Jesus rides into Jerusalem on a colt, the crowd praises Him, and He weeps over the city." },
    respond: { q: "Jesus came as a humble King, not the kind people expected. Where are you expecting Him to work your way instead of His?", pray: ["Jesus, the humble King", "Plans you hold tightly", "A heart that welcomes Him"], acts: ["Sing or say a song of praise to Jesus today", "Do one humble, unseen act of kindness", "Read Zechariah 9:9 and Luke 19:38 side by side"] },
    verses: { "Luke 19:38": "“Blessed is the King who comes in the name of the Lord!” “Peace in heaven and glory in the highest!”" },
  });
  addPool(1604, [
    forKids(mc("Who did Jesus send to fetch the colt?", ["Two of His disciples", "Twelve soldiers", "His mother"], "Luke 19:29–30.")),
    forKids(tf("The colt Jesus rode had been ridden many times before.", false, "False. Luke 19:30: “a colt tied there, on which no one has ever sat.”")),
    forAdults(deep(2, mc("The crowds shouted, “Hosanna to the Son of David!” Why that title?", ["It named Him the King promised to David", "David had built the temple", "It was a family nickname for Jesus", "It honored the Roman ruler of Judea"], "Matthew 21:9; 2 Samuel 7:16: God promised David a throne “established forever.”"))),
    forAdults(deep(2, mc("When the whole city asked, “Who is this?”, what did the crowds answer?", ["“Jesus, the prophet from Nazareth in Galilee”", "“The son of King Herod the Great”", "“A new high priest for the temple”", "“A Roman general come to rule”"], "Matthew 21:10–11."))),
    tf("Jesus said the temple should be “a house of prayer” but had become “a den of robbers.”", true, "Luke 19:46."),
  ]);

  /* ---------- Lesson 8 · The Last Supper ---------- */
  addPool(8, [
    forKids(mc("Which two disciples did Jesus send to prepare the Passover?", ["Peter and John", "James and Andrew", "Thomas and Philip"], "Luke 22:8.")),
    forKids(mc("Who would lead them to the room for the meal?", ["A man carrying a jug of water", "A priest from the temple", "A soldier on guard"], "Luke 22:10–12. It was a large upper room, already furnished.")),
    forKids(tf("Peter at first refused to let Jesus wash his feet.", true, "John 13:8: “Never shall You wash my feet!”")),
    forKids(mc("What new command did Jesus give?", ["Love one another as I have loved you", "Fast twice a week, every week", "Pray only inside the temple"], "John 13:34–35.")),
    forKids(mc("What did they do before going out to the Mount of Olives?", ["Sang a hymn", "Went fishing", "Went to sleep"], "Matthew 26:30.")),
    mc("At the supper, the disciples argued about…", ["which of them was the greatest", "who would pay for the meal", "where to sit", "who would carry the bread"], "Luke 22:24."),
    deep(2, tf("Jesus said He would not drink of the fruit of the vine again until the kingdom of God comes.", true, "Luke 22:18.")),
    forAdults(deep(2, mc("Jesus answered their argument by saying He was among them as…", ["one who serves", "their king", "their judge", "a guest"], "Luke 22:27: “But I am among you as one who serves.”"))),
    forAdults(deep(3, whereJesus("Passover remembered the lamb’s blood in Egypt. What did Jesus say the cup now meant?", ["The new covenant in His blood, poured out for them", "A reminder of Moses and nothing more", "A toast to the coming barley harvest", "A sign of their coming victory over Rome"], "Luke 22:20; Exodus 12:13: “when I see the blood, I will pass over you.” Jesus is the true Passover Lamb."))),
    forAdults(deep(2, mc("Paul says that whenever we eat the bread and drink the cup we…", ["proclaim the Lord’s death until He comes", "earn forgiveness for the week", "become part of Israel", "repeat His sacrifice"], "1 Corinthians 11:26."))),
    forAdults(deep(3, mc("Jesus said, “Unless I wash you, you have no part with Me.” What deeper washing does this point to?", ["Cleansing from sin that only He can give", "A rule to wash hands before meals", "Baptism in the Jordan River", "Washing the floor of the temple"], "John 13:8–10; 1 John 1:7: “the blood of Jesus His Son cleanses us from all sin.”"))),
    forAdults(deep(2, mc("Matthew 26:28 says His blood is poured out for many for…", ["the forgiveness of sins", "the healing of the land", "the building of the temple", "the defeat of Rome"], "Matthew 26:28."))),
  ]);

  /* ---------- 1605 · Gethsemane ---------- */
  addStoryLesson('jesus', 8, { id: 1605, title: "Gethsemane", sub: "“Not My will, but Yours be done”", verses: ["Luke 22:42"], items: [
    forKids(mc("Where did Jesus pray the night He was arrested?", ["In the garden of Gethsemane", "In the temple courts", "In a fishing boat"], "Matthew 26:36; John 18:1.")),
    forKids(mc("What did the disciples keep doing while Jesus prayed?", ["Falling asleep", "Singing songs", "Going fishing"], "Matthew 26:40, 43: “their eyes were heavy.”")),
    mc("Which three disciples did Jesus take farther with Him?", ["Peter, James and John", "Andrew, Philip and Thomas", "Matthew, Judas and Peter", "James, Thomas and Andrew"], "Mark 14:33."),
    deep(2, mcN("What “cup” did Jesus ask the Father to take away?", ["The suffering and judgment of the cross", "A cup of poison from His enemies", "The Passover cup on the table", "A cup of sour wine to drink"], "Matthew 26:39; John 18:11. The prophets spoke of “the cup of His fury” (Isaiah 51:17). Jesus would drink it for us.",
      ["No one was trying to poison Him. The “cup” is a picture the prophets used (Isaiah 51:17).", "That meal was already over; they had gone out to the Mount of Olives (Matthew 26:30).", "He was offered sour wine later, on the cross (John 19:29)."])),
    forKids(tf("An angel came to strengthen Jesus as He prayed.", true, "Luke 22:43.")),
    mc("How did Judas show the crowd which man was Jesus?", ["He kissed Him", "He pointed at Him", "He shouted His name", "He held up a lamp"], "Matthew 26:48–49."),
    forKids(mc("A servant’s ear was cut off. What did Jesus do?", ["He healed the ear", "He walked away", "He got angry"], "Luke 22:50–51: “He touched the man’s ear and healed him.”")),
    tf("The servant whose ear Peter cut off was named Barabbas.", false, "False. John 18:10: “The servant’s name was Malchus.” Barabbas was the prisoner the crowd chose instead of Jesus (John 18:40)."),
    forAdults(deep(2, mc("Jesus said He could call more than twelve legions of angels. Why didn’t He?", ["So the Scriptures would be fulfilled", "Because the angels were busy", "Because He was not able", "Because Peter had a sword"], "Matthew 26:53–54: “how then would the Scriptures be fulfilled that say it must happen this way?”"))),
    mc("Where was Jesus taken after His arrest?", ["To the house of Caiaphas the high priest", "Straight to Herod’s palace", "To a fortress by the sea", "To the synagogue in Nazareth"], "Matthew 26:57."),
    forAdults(deep(3, whereJesus("Adam disobeyed in a garden. What did Jesus do in Gethsemane?", ["He chose the Father’s will at great cost", "He hid from God among the trees", "He ate from a forbidden tree", "He asked God for a new garden"], "Genesis 3:6–8; Luke 22:42; Romans 5:19: “through the obedience of the one man the many will be made righteous.”"))),
    forAdults(deep(3, mc("Mark records Jesus praying, “Abba, Father.” What does this show?", ["The Son’s close trust in His Father, even in anguish", "That Jesus was unsure who God really was", "That He prayed only in the Greek language", "That He was simply quoting an old psalm"], "Mark 14:36: “Abba, Father… Yet not what I will, but what You will.”"))),
    deep(2, order("Put the night in order.", ["Jesus prays in Gethsemane", "Judas arrives with a crowd", "Jesus is led to Caiaphas", "Peter denies Him three times"], "Matthew 26:36–75.")),
    forAdults(deep(2, mc("When Jesus said “I am He” in the garden, what happened?", ["The soldiers drew back and fell to the ground", "The soldiers bowed down and worshiped Him", "An earthquake shook the whole garden", "Judas turned and ran away into the night"], "John 18:5–6."))),
    forKids(tf("After denying Jesus, Peter went outside and cried hard.", true, "Matthew 26:75: “And he went outside and wept bitterly.” Later Jesus forgave him (John 21:15–17).")),
    mc("What did all the disciples do when Jesus was arrested?", ["Deserted Him and fled", "Fought the soldiers", "Followed Him into the trial", "Went to tell Pilate"], "Matthew 26:56."),
    blank("Luke 22:42", ["cup", "will"], ["pain", "word", "way"]),
    build("Luke 22:42"),
  ] }, {
    read: { ref: "Matthew 26:36–56", book: "Matthew", why: "Jesus prays in Gethsemane, His friends sleep, and He is arrested." },
    respond: { q: "Jesus prayed, “Not My will, but Yours.” What is one thing you find hard to hand over to God right now?", pray: ["Jesus, who obeyed for us", "Something you want your way", "Strength to trust the Father"], acts: ["Pray Luke 22:42 about one real worry", "Stay awake and pray for a friend for five minutes tonight", "Forgive someone who let you down"] },
    verses: { "Luke 22:42": "“Father, if You are willing, take this cup from Me. Yet not My will, but Yours be done.”" },
  });
  addPool(1605, [
    forKids(mc("Jesus told His friends to watch and…", ["pray", "sleep", "eat"], "Matthew 26:41: “Watch and pray so that you will not enter into temptation.”")),
    forKids(mc("What did Jesus tell Peter to do with his sword?", ["Put it back", "Use it again", "Throw it away"], "John 18:11: “Put your sword back in its sheath!” See also Matthew 26:52.")),
    forAdults(deep(2, mc("“The spirit is willing, but the body is weak.” What was Jesus warning about?", ["Good intentions fail without watching and praying", "Bodies are evil, but spirits are always good", "Sleep is always sinful for a disciple", "Exercise matters more than prayer does"], "Matthew 26:40–41."))),
    forAdults(minAge(12, deep(3, mc("Luke says Jesus’ sweat became like drops of blood. What does this show?", ["How deep His anguish was as He faced the cross", "That soldiers had already hurt Him", "That He had a fever", "That He had fallen on rocks"], "Luke 22:44: “in His anguish, He prayed more earnestly.” He knew what the cross would cost, and went anyway.")))),
    tf("Jesus asked, “Judas, are you betraying the Son of Man with a kiss?”", true, "Luke 22:48."),
  ]);

  /* ---------- Lesson 9 · The Cross (and the burial) ---------- */
  addPool(9, [
    forKids(mc("What did Jesus pray for the people who crucified Him?", ["“Father, forgive them”", "“Father, punish them”", "“Father, stop them”"], "Luke 23:34: “Father, forgive them, for they do not know what they are doing.”")),
    forKids(mc("Who asked Pilate for Jesus’ body to bury it?", ["Joseph of Arimathea", "Peter the fisherman", "King Herod"], "Matthew 27:57–58.")),
    forKids(tf("Jesus was laid in an old family grave.", false, "False. Matthew 27:60. Joseph placed Him “in his own new tomb that he had cut into the rock.”")),
    forKids(mc("What was rolled across the tomb’s entrance?", ["A great stone", "A wooden door", "A heavy curtain"], "Matthew 27:60.")),
    forKids(mc("To one criminal who trusted Him, Jesus said, “Today you will be with Me in…”", ["Paradise", "Jerusalem", "the temple"], "Luke 23:42–43.")),
    mc("Which prisoner did Pilate release instead of Jesus?", ["Barabbas", "Malchus", "Simon", "Lazarus"], "Mark 15:6–15."),
    tf("The sign on the cross was written only in Latin.", false, "False. John 19:19–20. The sign, “JESUS OF NAZARETH, THE KING OF THE JEWS,” was “written in Hebrew, Latin, and Greek.”"),
    forAdults(deep(3, mc("Jesus cried, “My God, My God, why have You forsaken Me?” Which psalm begins this way?", ["Psalm 22", "Psalm 23", "Psalm 51", "Psalm 110"], "Mark 15:34; Psalm 22:1. The same psalm says, “They divide my garments among them” (22:18)."))),
    forAdults(deep(2, mc("What did the centurion say when Jesus died?", ["“Truly this man was the Son of God!”", "“He saved others but not Himself”", "“Let us see if Elijah comes”", "“What is truth?”"], "Mark 15:39."))),
    forAdults(deep(3, whereJesus("Isaiah 53:5 says, “by His stripes we are healed.” How does the cross fulfill it?", ["Jesus bore our punishment and brings us peace", "It is only about curing sickness", "It describes Isaiah’s own suffering", "It means the cross made Jesus ill"], "Isaiah 53:5; 1 Peter 2:24: “He Himself bore our sins in His body on the tree… ‘By His stripes you are healed.’”"))),
    forAdults(deep(2, mc("Pilate said three times that he found no charge against Jesus. What does this show?", ["Jesus died innocent, not for His own wrongs", "Pilate became a follower of Jesus", "The leaders had no law of their own", "Rome approved of all Jesus taught"], "Luke 23:4, 14, 22. The Innocent One died for the guilty."))),
    forAdults(deep(2, mc("Who brought about seventy-five pounds of spices for Jesus’ burial?", ["Nicodemus", "Zacchaeus", "Lazarus", "Matthew"], "John 19:39–40. He had first come to Jesus at night (John 3:2)."))),
  ]);

  /* ---------- Lesson 10 · Risen! ---------- */
  addPool(10, [
    forKids(mc("When they heard the tomb was empty, what did Peter and the other disciple do?", ["Ran to the tomb", "Hid at home", "Went fishing"], "John 20:3–4.")),
    forKids(mc("At first Mary thought the risen Jesus was…", ["the gardener", "a soldier", "an angel"], "John 20:15.")),
    forKids(mc("How did Mary know it was Jesus?", ["He said her name", "He showed her a scroll", "He sang a song"], "John 20:16: Jesus said to her, “Mary.”")),
    forKids(tf("Jesus said to His disciples, “Peace be with you.”", true, "John 20:19.")),
    forKids(mc("What did Jesus say to Thomas?", ["“Stop doubting and believe”", "“Go away”", "“You are too late”"], "John 20:27.")),
    mc("In the tomb, what was lying separate from the linen cloths?", ["The cloth from around His head", "The sandals He had worn", "A small jar of burial spices", "His robe"], "John 20:7. The cloth was rolled up by itself. No thief would stop to do that."),
    tf("The disciples rolled away the stone while the guards slept.", false, "False. Matthew 28:2: “an angel of the Lord descended from heaven, rolled away the stone, and sat on it.”"),
    forAdults(deep(2, mc("What story were the guards paid to tell?", ["The disciples stole the body while they slept", "The women had gone to the wrong tomb", "Jesus had not really died on the cross", "Pilate had the body moved in the night"], "Matthew 28:11–15."))),
    forAdults(deep(3, objQ("“The disciples just stole the body.”", "What weighs against that?", ["The tomb was guarded, and hundreds saw Him alive", "The tomb never had a stone at all", "The disciples were Roman soldiers too", "No one ever claimed the tomb was empty"], "Matthew 27:66; 28:11–15; 1 Corinthians 15:6. Even the guards’ cover story admitted the tomb was empty."))),
    forAdults(deep(2, mc("On the road to Emmaus, when did the two disciples recognize Jesus?", ["When He broke the bread", "When He showed His scars", "When He called their names", "When He walked on water"], "Luke 24:30–31, 35."))),
    forAdults(deep(3, mc("Romans 4:25 says Jesus was raised to life for our…", ["justification", "instruction", "comfort", "reputation"], "Romans 4:25: “He was delivered over to death for our trespasses and was raised to life for our justification.”"))),
    forAdults(deep(3, whereJesus("Jesus once said, “Destroy this temple, and in three days I will raise it up.” What did He mean?", ["The temple of His body", "The stone temple in Jerusalem", "The synagogue in Capernaum", "The tabernacle of Moses"], "John 2:19–22. After He was raised, the disciples remembered and believed."))),
  ]);

  /* ---------- 1606 · The Great Commission and the Ascension ---------- */
  addStoryLesson('jesus', 10, { id: 1606, title: "Taken Up", sub: "The Great Commission and the Ascension", verses: ["Matthew 28:20"], items: [
    forKids(mc("For how many days did the risen Jesus appear to His followers?", ["Forty", "Three", "Seven"], "Acts 1:3: “He appeared to them over a span of forty days.”")),
    mc("Jesus said, “All authority in heaven and on earth has been given to…”", ["Me", "the apostles", "the church", "Peter"], "Matthew 28:18."),
    forKids(mc("What did Jesus promise at the end of Matthew?", ["“I am with you always”", "“You will never be sad”", "“You will all be rich”"], "Matthew 28:20: “And surely I am with you always, even to the end of the age.”")),
    mc("Where did Jesus tell the disciples to wait for the Father’s promised gift?", ["Jerusalem", "Galilee", "Bethlehem", "Rome"], "Acts 1:4; Luke 24:49: “remain in the city until you have been clothed with power from on high.”"),
    forKids(mc("Who stood beside the disciples as they looked into the sky?", ["Two men dressed in white", "Two Roman soldiers", "Two shepherds"], "Acts 1:9–10. A cloud had hidden Jesus from their sight.")),
    tf("Two men dressed in white said Jesus will come back the same way He went.", true, "Acts 1:10–11: “This same Jesus… will come back in the same way you have seen Him go into heaven.”"),
    mc("In Acts 1:8, where did Jesus say His witnesses would go?", ["From Jerusalem to the ends of the earth", "Only to Jerusalem and nowhere else", "Only to Galilee and the towns nearby", "To Rome and the emperor’s palace only"], "Acts 1:8."),
    forKids(tf("After Jesus went up to heaven, the disciples went home sad.", false, "False. Luke 24:52: “they worshiped Him and returned to Jerusalem with great joy.”")),
    forAdults(deep(3, mcN("Jesus said it was for their good that He was going away. Why?", ["He would send the Advocate, the Holy Spirit", "They needed a rest from ministry", "They could choose a new leader", "The Romans would leave them alone"], "John 16:7: “Unless I go away, the Advocate will not come to you; but if I go, I will send Him to you.”",
      ["Jesus sent them to work, not to rest: “go and make disciples” (Matthew 28:19).", "Jesus is still the Head; the Spirit would be their Helper (John 14:16–18).", "Jesus warned they would face trouble, but promised the Spirit’s power (Acts 1:8)."]))),
    forAdults(deep(2, mc("They asked if He would now restore the kingdom to Israel. How did Jesus answer?", ["The timing is the Father’s; they would be witnesses", "Yes, it would happen within a few days", "First they must rise up and fight Rome", "He would not give them any answer"], "Acts 1:6–8."))),
    forAdults(deep(3, whereJesus("Hebrews says Jesus “sat down at the right hand” of God. What is He doing for us now?", ["He always lives to intercede for His people", "Nothing at all until the very end", "Waiting until He can become King", "Resting from His work for good"], "Hebrews 1:3; 7:25: “He is able to save completely those who draw near to God through Him, since He always lives to intercede for them.”"))),
    mc("In Luke 24:50–51, what was Jesus doing as He was carried up?", ["Blessing them with lifted hands", "Riding in a chariot", "Teaching from a boat", "Breaking bread"], "Luke 24:50–51."),
    forAdults(deep(3, explainQ("A friend asks, “If Jesus left, how is He with us always?”", ["He reigns in heaven and is with us by His Spirit", "He meant it only for the eleven disciples", "He is with us only as a fond memory", "He is hidden somewhere here on earth"], "Matthew 28:20; John 14:16–18: “I will not leave you as orphans; I will come to you.”"))),
    deep(2, order("Put the forty days and the ascension in order.", ["Jesus rises from the dead", "Jesus appears over forty days", "Jesus is taken up into heaven", "The disciples pray together in the upper room"], "Acts 1:3–14.")),
    forKids(mc("From which hill near Jerusalem was Jesus taken up?", ["The Mount of Olives", "Mount Sinai", "Mount Carmel"], "Acts 1:9–12.")),
    forAdults(deep(2, mc("Who prayed with the eleven in the upper room after the ascension?", ["The women, Mary, and Jesus’ brothers", "Pilate’s soldiers and their captain", "The chief priests and the elders", "The Pharisees"], "Acts 1:13–14."))),
    blank("Matthew 28:20", ["obey", "always", "age"], ["follow", "forever", "world"]),
    build("Matthew 28:20"),
  ] }, {
    read: { ref: "Acts 1:1–14", book: "Acts", why: "The risen Jesus promises the Spirit, sends His friends as witnesses, and is taken up into heaven." },
    respond: { q: "Jesus promised, “I am with you always,” and sent His friends to every nation. Where is He sending you this week?", pray: ["The risen King on His throne", "Fear of speaking about Him", "The Spirit’s power to witness"], acts: ["Tell one person what Jesus has done for you", "Pray for a missionary or a nation by name", "Write Matthew 28:20 somewhere you will see it daily"] },
    verses: { "Matthew 28:20": "and teaching them to obey all that I have commanded you. And surely I am with you always, even to the end of the age.”" },
  });
  addPool(1606, [
    forKids(mc("Where did the eleven meet Jesus on a mountain?", ["Galilee", "Egypt", "Samaria"], "Matthew 28:16.")),
    forKids(tf("When they saw Jesus on the mountain, they worshiped Him.", true, "Matthew 28:17.")),
    forAdults(deep(3, mc("Philippians 2:9 says God exalted Jesus to the highest place. Which event marks that?", ["His going up to the Father’s right hand", "His baptism in the Jordan River", "His birth in the town of Bethlehem", "His ride into Jerusalem on a colt"], "Philippians 2:8–9; Hebrews 1:3: “He sat down at the right hand of the Majesty on high.”"))),
    forAdults(deep(2, mc("Matthew 28:17 says some doubted. What did Jesus do next?", ["Came to them and spoke of His authority", "Left them behind on the mountain", "Sent the doubters back home", "Chose some new disciples instead"], "Matthew 28:17–18: “Then Jesus came to them and said, ‘All authority in heaven and on earth has been given to Me.’”"))),
    mc("What did Jesus say must be proclaimed in His name to all nations?", ["Repentance and forgiveness of sins", "The laws of the temple", "The rules of the Pharisees", "Loyalty to Caesar"], "Luke 24:46–47."),
  ]);
}
