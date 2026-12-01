/* ============ CHARACTER PROFILES ============
   title, bio, story beats [label, ref], said (ref read live from the BSB, or null when Scripture records no words),
   links [id, relationship], lv = lessons they appear in, ask = questions asked in their own voice [q, right, wrong×3, why] */
const PROFILES={
 shep:{title:"Night-shift witnesses",bio:"Ordinary shepherds keeping watch near Bethlehem were the first people told that the Savior had been born. They hurried to find Him, then told everyone what they had seen.",
  story:[["An angel appears in the night","Luke 2:8"],["A sky full of angels praises God","Luke 2:13"],["They find the baby in a manger","Luke 2:16"],["They spread the news and go home praising God","Luke 2:17"]],
  said:"Luke 2:15",links:[["mary","Met her newborn Son"],["joseph","Met him in Bethlehem"],["magi","Also came to worship"]],lv:[1,114,121],
  ask:[["The angel gave the shepherds a sign to find the baby. What was it?","A baby wrapped in cloths, lying in a manger","A star stopped over a house","A dove landing on a stable","A lamb waiting at the door","Luke 2:12."],
       ["The angel said the good news of great joy was for whom?","All the people","Only the priests","Only shepherds","Only Bethlehem","Luke 2:10."],
       ["After the shepherds saw Jesus, what did they do?","Told everyone what they'd been told about Him","Kept it a secret","Moved into Bethlehem","Followed a star east","Luke 2:17–18."]]},
 andrew:{title:"The one who brings people",bio:"A fisherman from Bethsaida who first followed John the Baptist. When John pointed to Jesus, Andrew followed Him, then went straight to get his brother Simon.",
  story:[["Follows Jesus after John points Him out","John 1:37"],["Brings his brother Simon to Jesus","John 1:41"],["Leaves his nets to follow","Matthew 4:18"],["Finds a boy with a small lunch","John 6:8"]],
  said:"John 1:41",links:[["peter","Brother"],["jbapt","First teacher"],["japost","Fellow fisherman"]],lv:[3,5,124],
  ask:[["Andrew brought his brother to Jesus. What new name did Jesus give him?","Cephas, which means Peter","Boanerges","Didymus","Barnabas","John 1:42."],
       ["Before Andrew followed Jesus, whose disciple was he?","John the Baptist","Gamaliel","Nicodemus","Simeon","John 1:35–40."],
       ["At the feeding of the 5,000, Andrew found a boy's lunch. What was in it?","Five barley loaves and two small fish","Seven loaves and a few fish","Twelve loaves and some oil","Two loaves and five fish","John 6:9. Barley bread! Barley approves."]]},
 martha:{title:"The busy believer",bio:"Martha lived in Bethany with her sister Mary and brother Lazarus, and often hosted Jesus. Busy serving, she learned to sit at His feet, and she confessed her faith in Him at her brother's tomb.",
  story:[["Welcomes Jesus into her home","Luke 10:38"],["Jesus says Mary chose the good portion","Luke 10:41"],["Runs to meet Jesus after Lazarus dies","John 11:20"],["Serves at a dinner for Jesus","John 12:2"]],
  said:"John 11:27",links:[["lazarus","Brother"]],lv:[5,7],
  ask:[["Jesus told Martha, “I am the resurrection and the life.” Who had just died?","Her brother Lazarus","Her father","Zacchaeus","Jairus","John 11:21–25."],
       ["When Martha complained that Mary wasn't helping, what did Jesus say Mary had chosen?","The good portion, sitting at His feet","The easier job","The seat of honor","To leave for Jerusalem","Luke 10:39–42."],
       ["How many days had Lazarus been in the tomb when Jesus arrived?","Four","Three","Seven","One","John 11:17."]]},
 zacc:{title:"Small man, big change",bio:"The chief tax collector of Jericho, rich and disliked. Too short to see Jesus over the crowd, he climbed a tree. Jesus called him by name, came to his house, and his life turned around.",
  story:[["Climbs a sycamore tree to see Jesus","Luke 19:4"],["Jesus calls him by name","Luke 19:5"],["Promises to give and repay","Luke 19:8"],["“Today salvation has come to this house”","Luke 19:9"]],
  said:"Luke 19:8",links:[["matthew","Fellow tax collector"],["bart","Also met Jesus in Jericho"]],lv:[6],
  ask:[["Zacchaeus was too short to see over the crowd. What did he climb?","A sycamore tree","An olive tree","The city wall","A rooftop","Luke 19:4."],
       ["Which city did Zacchaeus live in?","Jericho","Capernaum","Bethany","Nazareth","Luke 19:1–2."],
       ["Another tax collector left his booth to follow Jesus. Who?","Matthew","Thomas","Andrew","Nicodemus","Matthew 9:9."]]},
 simon:{title:"The cross carrier",bio:"A man from Cyrene in North Africa, coming in from the countryside, who was forced by Roman soldiers to carry Jesus' cross. Mark names his sons, which suggests the early church knew the family.",
  story:[["Comes in from the country","Mark 15:21"],["Made to carry the cross behind Jesus","Luke 23:26"]],
  said:null,silent:"Scripture records no words from Simon. Sometimes faithfulness looks like carrying what you've been handed.",links:[],lv:[9],
  ask:[["Where was Simon, who carried Jesus' cross, from?","Cyrene","Corinth","Cana","Caesarea","Mark 15:21."],
       ["Mark names Simon of Cyrene's sons. Who were they?","Alexander and Rufus","James and John","Peter and Andrew","Silas and Timothy","Mark 15:21."],
       ["Luke says Simon carried the cross where?","Behind Jesus","Ahead of Jesus","Up a hill alone","Only to the city gate","Luke 23:26."]]},
 bart:{title:"The man who wouldn't be quiet",bio:"A blind beggar sitting by the road outside Jericho. When the crowd told him to hush, he shouted even louder. Jesus called him, healed him, and he followed Jesus down the road.",
  story:[["Sits begging by the road","Mark 10:46"],["Shouts louder when told to be quiet","Mark 10:48"],["Throws off his cloak and jumps up","Mark 10:50"],["Receives his sight and follows Jesus","Mark 10:52"]],
  said:"Mark 10:51",links:[["zacc","Also met Jesus in Jericho"]],lv:[5],
  ask:[["The name Bartimaeus means “son of” whom?","Timaeus","Zebedee","Jonah","Alphaeus","Mark 10:46."],
       ["When Jesus called Bartimaeus, what did he throw aside?","His cloak","His staff","His bowl","His sandals","Mark 10:50."],
       ["What did Bartimaeus call Jesus when he cried out?","Son of David","Son of Joseph","Teacher of Israel","King of Rome","Mark 10:47."]]},
 joseph:{title:"The quiet obeyer",bio:"A carpenter from David's family line, engaged to Mary. Every time God spoke to him in a dream, he got up and obeyed: he married Mary, fled to Egypt and later settled in Nazareth.",
  story:[["Plans to end the engagement quietly","Matthew 1:19"],["An angel speaks to him in a dream","Matthew 1:20"],["Flees with his family to Egypt","Matthew 2:14"],["Settles in Nazareth","Matthew 2:23"],["Searches for 12-year-old Jesus","Luke 2:48"]],
  said:null,silent:"Scripture records no words from Joseph, only what he did. His obedience did the talking.",links:[["mary","Wife"],["shep","Welcomed them in Bethlehem"],["magi","Welcomed them in Bethlehem"]],lv:[1,119,120],
  ask:[["How did God usually speak to Joseph?","In dreams","Through a burning bush","By a voice from the sky","Through Simeon","Matthew 1:20; 2:13, 19."],
       ["Where did Joseph take Mary and Jesus to escape King Herod?","Egypt","Babylon","Damascus","Rome","Matthew 2:14."],
       ["Whose family line was Joseph from?","King David's","Moses'","Aaron the priest's","King Saul's","Matthew 1:20."]]},
 matthew:{title:"From tax booth to Gospel",bio:"A tax collector in Capernaum, also called Levi. When Jesus said “Follow Me,” he got up and left his booth, then threw a big dinner for his tax-collector friends to meet Jesus. The first Gospel bears his name.",
  story:[["Called at his tax booth","Matthew 9:9"],["Hosts a dinner full of sinners","Matthew 9:10"],["Named among the Twelve","Matthew 10:3"]],
  said:null,silent:"The Gospels record no spoken words from Matthew. Christians have long credited him with writing a whole Gospel instead.",links:[["zacc","Fellow tax collector"],["peter","Fellow disciple"],["andrew","Fellow disciple"]],lv:[3,4],
  ask:[["Jesus called Matthew while he sat at his tax booth. What did Jesus say?","“Follow Me”","“Come and see”","“Sell everything”","“Go in peace”","Matthew 9:9."],
       ["Luke calls Matthew by another name. Which?","Levi","Silas","Bartholomew","Thaddaeus","Luke 5:27."],
       ["Which two disciples fished with their father Zebedee?","James and John","Peter and Andrew","Philip and Nathanael","Thomas and Simon","Matthew 4:21."]]},
 thomas:{title:"The honest doubter",bio:"One of the Twelve, called Didymus (the Twin). He was brave enough to go to Jerusalem with Jesus and honest enough to say when he didn't understand. When he saw the risen Jesus, he gave one of the clearest confessions in the Bible.",
  story:[["“Let us also go, so that we may die with Him”","John 11:16"],["Asks how they can know the way","John 14:5"],["Won't believe without seeing","John 20:25"],["“My Lord and my God!”","John 20:28"]],
  said:"John 20:28",links:[["peter","Fellow disciple"],["japost","Fellow disciple"],["magd","She saw Jesus first"]],lv:[7,8,10],
  ask:[["When Thomas asked how they could know the way, what did Jesus answer?","“I am the way and the truth and the life”","“Follow the law”","“Ask the priests”","“Look to the temple”","John 14:6."],
       ["Thomas's nickname, Didymus, means what?","Twin","Doubter","Rock","Son of thunder","John 11:16."],
       ["Who was the first to see the risen Jesus?","Mary Magdalene","Peter","Thomas","John","John 20:14–18."]]},
 nico:{title:"The night visitor",bio:"A Pharisee and member of the ruling council who came to Jesus at night with questions. Jesus told him he must be born again. Later he spoke up for Jesus and helped bury Him.",
  story:[["Comes to Jesus at night","John 3:2"],["Hears “You must be born again”","John 3:7"],["Speaks up for Jesus in the council","John 7:50"],["Helps bury Jesus","John 19:39"]],
  said:"John 3:4",links:[["japost","Wrote down their conversation"]],lv:[7,9,125],
  ask:[["Jesus told Nicodemus he must be born again. What did Nicodemus ask?","How can a man be born when he is old?","Which law must I keep?","Who are You?","Where is the kingdom?","John 3:4."],
       ["What did Jesus compare the Spirit to when He talked with Nicodemus?","The wind","A fire","A dove","Living water","John 3:8. Living water came up in a different talk, with the woman at the well (John 4)."],
       ["Nicodemus helped bury Jesus with another council member. Who?","Joseph of Arimathea","Gamaliel","Caiaphas","Zacchaeus","John 19:38–39."]]},
 magi:{title:"Star-followers from the East",bio:"Learned men from the east who followed a star to Jerusalem and then to Bethlehem. They worshiped the child and gave gold, frankincense and myrrh, then went home another way.",
  story:[["See His star rise","Matthew 2:2"],["Meet King Herod","Matthew 2:7"],["The star leads them to the house","Matthew 2:9"],["Warned in a dream to avoid Herod","Matthew 2:12"]],
  said:"Matthew 2:2",links:[["mary","Found the child with her"],["joseph","Visited his home"],["shep","Also came to worship"]],lv:[123],
  ask:[["How many Magi does the Bible say there were?","It doesn't say","Three","Twelve","Two","Matthew 2:1–11 lists three gifts but never says how many Magi came."],
       ["Which king tried to trick the Magi into revealing where the child was?","Herod","Caesar Augustus","Pilate","Solomon","Matthew 2:7–8."],
       ["When the Magi found Jesus, where was He?","In a house with Mary","In a manger with shepherds","In the temple","In Egypt","Matthew 2:11."]]},
 jbapt:{title:"The voice in the wilderness",bio:"The son of Zechariah and Elizabeth, sent to prepare the way for Jesus. He preached repentance in the wilderness, wore camel's hair, baptized Jesus and pointed his own followers to Him.",
  story:[["Born to Elizabeth in her old age","Luke 1:57"],["Preaches in the wilderness","Matthew 3:1"],["Baptizes Jesus","Matthew 3:13"],["“Look, the Lamb of God!”","John 1:29"],["“He must increase; I must decrease”","John 3:30"]],
  said:"John 1:29",links:[["elizabeth","Mother"],["andrew","His disciple first"],["gabriel","Announced his birth"]],lv:[2,124],
  ask:[["What did John the Baptist eat in the wilderness?","Locusts and wild honey","Manna and quail","Barley bread and fish","Figs and olives","Matthew 3:4."],
       ["Which prophet's words describe John as a voice calling in the wilderness?","Isaiah","Jeremiah","Jonah","Ezekiel","Matthew 3:3 quotes Isaiah 40:3."],
       ["At Jesus' baptism, what came down on Him like a dove?","The Spirit of God","An angel","Fire from heaven","A bright star","Matthew 3:16."]]},
 magd:{title:"First witness of the resurrection",bio:"From the town of Magdala. Jesus set her free from seven demons, and she followed and supported Him. She stayed near the cross, and she was the first person to see Him risen.",
  story:[["Set free by Jesus","Luke 8:2"],["Supports His ministry","Luke 8:3"],["Stands near the cross","John 19:25"],["Finds the stone rolled away","John 20:1"],["Meets the risen Lord","John 20:16"]],
  said:"John 20:18",links:[["peter","Ran to tell him"],["japost","Ran to tell him"],["mary","Stood together at the cross"]],lv:[9,10],
  ask:[["At first, Mary Magdalene thought the risen Jesus was who?","The gardener","An angel","Peter","A ghost","John 20:15."],
       ["How did Mary Magdalene finally recognize Him?","He said her name","He broke bread","She saw the nail marks","He told a parable","John 20:16."],
       ["Which two disciples ran to the tomb after Mary told them?","Peter and John","James and Andrew","Thomas and Matthew","Philip and Nathanael","John 20:2–4."]]},
 japost:{title:"The disciple Jesus loved",bio:"A fisherman, son of Zebedee and brother of James, and one of Jesus' closest friends. He leaned on Jesus at the Last Supper, stood at the cross and took Jesus' mother into his home. Christians have long credited him with John's Gospel.",
  story:[["Called from his father's boat","Matthew 4:21"],["Nicknamed a Son of Thunder","Mark 3:17"],["Leans on Jesus at the Last Supper","John 13:23"],["Takes Mary into his home","John 19:27"],["Outruns Peter to the tomb","John 20:4"]],
  said:"John 21:7",links:[["peter","Fishing partner"],["mary","Took her into his home"],["andrew","Fellow fisherman"],["magd","She ran to tell him"]],lv:[3,8,9,10],
  ask:[["What nickname did Jesus give James and John?","Sons of Thunder","Fishers of Men","Sons of Light","The Twins","Mark 3:17."],
       ["Peter and John ran to the empty tomb. Who got there first?","John, but Peter went in first","Peter","They arrived together","Thomas beat them both","John 20:4–6."],
       ["From the cross, Jesus asked John to care for whom?","His mother, Mary","Mary Magdalene","Peter","Lazarus","John 19:26–27."]]},
 lazarus:{title:"Four days dead, then not",bio:"Brother of Martha and Mary in Bethany, and a friend Jesus loved. He died and lay in the tomb four days until Jesus called him out. So many believed because of him that the chief priests plotted to kill him too.",
  story:[["Falls sick in Bethany","John 11:1"],["Jesus weeps","John 11:35"],["“Lazarus, come out!”","John 11:43"],["Eats dinner with Jesus","John 12:2"],["The priests plot against him","John 12:10"]],
  said:null,silent:"Scripture records no words from Lazarus. His life after the tomb said plenty.",links:[["martha","Sister"]],lv:[5,7],
  ask:[["What did Jesus call out at Lazarus's tomb?","“Lazarus, come out!”","“Get up and walk”","“Talitha koum”","“Your faith has healed you”","John 11:43."],
       ["Which very short verse shows how Jesus felt at Lazarus's tomb?","“Jesus wept”","“Jesus laughed”","“Jesus slept”","“Jesus waited”","John 11:35."],
       ["After Lazarus was raised, what did the chief priests plan?","To kill him too","To make him a priest","To question him","To send him to Pilate","John 12:10."]]},
 peter:{title:"The Rock",bio:"Simon, a fisherman, renamed Peter (“rock”) by Jesus. Bold and impulsive, he walked on water and sank, confessed Jesus as the Christ, then denied Him three times. Jesus restored him, and he preached at Pentecost.",
  story:[["Leaves his nets to follow Jesus","Matthew 4:18"],["Walks on water, then sinks","Matthew 14:29"],["“You are the Christ”","Matthew 16:16"],["Denies Jesus three times","Luke 22:61"],["Restored by the sea","John 21:17"],["Preaches at Pentecost","Acts 2:14"]],
  said:"Matthew 16:16",links:[["andrew","Brother"],["japost","Fishing partner"],["thomas","Fellow disciple"],["matthew","Fellow disciple"],["magd","She brought him the news"]],lv:[3,8,10],
  ask:[["Who brought Peter to Jesus?","His brother Andrew","James","John","Philip","John 1:40–42."],
       ["Two of the Twelve were named Simon. What was the other Simon called?","Simon the Zealot","Simon the tanner","Simon of Cyrene","Simon the leper","Luke 6:15. The others are real Simons in the Bible, just not disciples."],
       ["Which disciple said he wouldn't believe until he saw the nail marks?","Thomas","Matthew","Andrew","John","John 20:25."],
       ["By the sea, Jesus asked Peter the same question three times. What was it?","“Do you love Me?”","“Who do you say I am?”","“Why did you doubt?”","“Will you deny Me?”","John 21:15–17."]]},
 mary:{title:"The Lord's servant",bio:"A young woman from Nazareth, engaged to Joseph, chosen to be the mother of Jesus. She answered God with faith, treasured what she saw, stood by her Son at the cross and prayed with the disciples after He rose.",
  story:[["Gabriel brings the news","Luke 1:28"],["Visits her relative Elizabeth","Luke 1:39"],["Sings her song of praise","Luke 1:46"],["Gives birth in Bethlehem","Luke 2:7"],["At the wedding in Cana","John 2:3"],["Stands at the cross","John 19:25"],["Prays with the believers","Acts 1:14"]],
  said:"Luke 1:38",links:[["joseph","Husband"],["elizabeth","Relative"],["gabriel","Brought her the news"],["japost","Took her into his home"],["simeon","Blessed her baby"]],lv:[1,113,115,116,120],
  ask:[["At the wedding in Cana, what did Mary tell the servants?","“Do whatever He tells you”","“Bring more wine”","“Wait for the master”","“Go ask Joseph”","John 2:5."],
       ["Which relative of Mary had a baby in her old age?","Elizabeth","Anna","Martha","Ruth","Luke 1:36."],
       ["After the shepherds' visit, what did Mary do with all these things?","Treasured them up in her heart","Wrote them down","Told the priests","Kept them from Joseph","Luke 2:19."]]},
 simeon:{title:"He waited to see salvation",bio:"A righteous, devout man in Jerusalem. The Holy Spirit promised he would not die before seeing the Lord's Christ. When Mary and Joseph brought baby Jesus to the temple, Simeon took Him in his arms and praised God.",
  story:[["Promised he would see the Christ","Luke 2:26"],["Led by the Spirit into the temple","Luke 2:27"],["Holds Jesus and praises God","Luke 2:28"],["Blesses Mary and warns her","Luke 2:34"]],
  said:"Luke 2:30",links:[["anna","Met Jesus the same day"],["mary","Blessed her"],["joseph","Blessed him"]],lv:[122],
  ask:[["The Holy Spirit promised Simeon he wouldn't die before seeing whom?","The Lord's Christ","The rebuilt temple","The fall of Rome","Elijah","Luke 2:26."],
       ["Simeon said Jesus would be a light for revelation to whom?","The Gentiles","The priests only","The angels","The kings of Israel","Luke 2:32."],
       ["Another faithful elder met Jesus in the temple that day. Who?","Anna the prophetess","Elizabeth","Zechariah","Nicodemus","Luke 2:36–38."]]},
 elizabeth:{title:"Blessed in her old age",bio:"A descendant of Aaron, married to the priest Zechariah. They were righteous but childless and old, until God gave them John. Filled with the Spirit, she was the first to call Mary's baby “my Lord.”",
  story:[["Righteous but childless","Luke 1:6"],["Expecting at last","Luke 1:24"],["Her baby leaps when Mary arrives","Luke 1:41"],["Names her son John","Luke 1:60"]],
  said:"Luke 1:42",links:[["jbapt","Son"],["mary","Relative"],["gabriel","Announced her son"]],lv:[111,112,115,117],
  ask:[["When Mary greeted Elizabeth, what did Elizabeth's unborn baby do?","Leaped in her womb","Kicked three times","Stayed very still","Got the hiccups","Luke 1:41."],
       ["Why couldn't Zechariah speak for months?","He didn't believe Gabriel's message","He was sick","He took a vow of silence","He was afraid of Herod","Luke 1:20."],
       ["Everyone expected Elizabeth's son to be named after his father. What was he named?","John","Zechariah","Elijah","Samuel","Luke 1:59–63."]]},
 anna:{title:"The prophetess of the temple",bio:"A prophetess from the tribe of Asher, widowed young, who spent her long life worshiping in the temple day and night. When she saw baby Jesus, she thanked God and told everyone waiting for redemption.",
  story:[["Never leaves the temple","Luke 2:37"],["Gives thanks when she sees Jesus","Luke 2:38"]],
  said:null,silent:"Scripture tells us Anna spoke about Jesus to everyone, but doesn't quote her words.",links:[["simeon","Met Jesus the same day"],["mary","Saw her baby"]],lv:[122],
  ask:[["Which tribe of Israel was Anna from?","Asher","Judah","Levi","Benjamin","Luke 2:36."],
       ["How did Anna worship in the temple?","Day and night, with fasting and prayer","Only on the Sabbath","Once a year at Passover","By offering lambs","Luke 2:37."],
       ["Who did Anna tell about baby Jesus?","Everyone waiting for the redemption of Jerusalem","Only the priests","King Herod","No one","Luke 2:38."]]},
 gabriel:{title:"Messenger before God",bio:"An angel who stands in the presence of God. He explained visions to the prophet Daniel, then centuries later announced the births of John the Baptist and of Jesus.",
  story:[["Explains Daniel's vision","Daniel 8:16"],["Appears to Zechariah in the temple","Luke 1:19"],["Sent to Mary in Nazareth","Luke 1:26"]],
  said:"Luke 1:37",links:[["mary","Brought her the news"],["elizabeth","Announced her son"],["jbapt","Announced his birth"]],lv:[111,112,113],
  ask:[["Which Old Testament prophet did Gabriel also visit?","Daniel","Isaiah","Elijah","Jonah","Daniel 8:16; 9:21."],
       ["What did Gabriel tell Mary to name her son?","Jesus","Immanuel","John","David","Luke 1:31."],
       ["Where was Zechariah when Gabriel appeared to him?","Burning incense in the temple","Praying at home","Out in the fields","In the synagogue","Luke 1:9–11."]]}
};
/* More questions per character, so daily quizzes and lesson cameos vary. [question, right, wrong×3, why] */
const MORE_ASK={
 shep:[["Where were the shepherds when the angel appeared?","In the fields nearby, watching their flocks at night","In the temple courts","On the road to Jerusalem","At an inn in Bethlehem","Luke 2:8."],
  ["How did the shepherds feel when the glory of the Lord shone around them?","Terrified","Bored","Calm and curious","Angry","Luke 2:9."],
  ["What did the angel call the baby born in the city of David?","A Savior, who is Christ the Lord","A prophet like Moses","A great high priest","A new king for Rome","Luke 2:11."],
  ["What did the heavenly host praise God with?","“Glory to God in the highest, and on earth peace…”","“Holy, holy, holy is the LORD…”","“Hosanna in the highest!”","“Worthy is the Lamb…”","Luke 2:14."],
  ["How did the shepherds go to find the baby?","They hurried off","They waited until morning","They sent a messenger","They followed a star","Luke 2:16."]],
 andrew:[["Which town were Andrew and Peter from?","Bethsaida","Nazareth","Jericho","Bethany","John 1:44."],
  ["Jesus promised to make Andrew and Peter what?","Fishers of men","Kings of Israel","Teachers of the law","Shepherds of a flock","Matthew 4:19."],
  ["What were Andrew and Peter doing when Jesus called them?","Casting a net into the sea","Mending tents","Selling fish at the market","Praying in the synagogue","Matthew 4:18."],
  ["When Jesus asked His first two followers what they wanted, what did they ask?","“Rabbi, where are You staying?”","“Are You Elijah?”","“Can we be Your servants?”","“When will the kingdom come?”","John 1:38."],
  ["When some Greeks wanted to see Jesus, Philip told which disciple first?","Andrew","Peter","John","Judas","John 12:20–22."]],
 martha:[["Which village did Martha live in?","Bethany","Bethlehem","Capernaum","Cana","John 11:1."],
  ["When Jesus said to take away the stone, what did Martha warn Him?","“By now he stinks”","“The stone is too heavy”","“The Romans will see”","“It's the Sabbath”","John 11:39."],
  ["Jesus said Martha was worried and upset about what?","Many things","Money","The Pharisees","The weather","Luke 10:41."],
  ["Martha said she knew Lazarus would rise again when?","In the resurrection at the last day","In three days","When the Messiah came to Bethany","Never","John 11:24."],
  ["After talking with Jesus, who did Martha go and call?","Her sister Mary","Her brother Lazarus","The disciples","The priests","John 11:28."]],
 zacc:[["What was Zacchaeus's job?","Chief tax collector","Fisherman","Priest","Roman soldier","Luke 19:2."],
  ["How did Zacchaeus welcome Jesus?","Joyfully","Nervously","Grudgingly","Secretly at night","Luke 19:6."],
  ["How did the crowd react when Jesus went to Zacchaeus's house?","They grumbled that He was the guest of a sinner","They cheered","They followed Him inside","They brought gifts","Luke 19:7."],
  ["How much of his possessions did Zacchaeus give to the poor?","Half","All of it","A tenth","None","Luke 19:8."],
  ["Jesus said the Son of Man came to do what?","To seek and to save the lost","To judge the world","To rebuild the temple","To overthrow Rome","Luke 19:10."]],
 simon:[["Where was Jesus taken to be crucified?","Golgotha, the Place of the Skull","The Mount of Olives","The temple courts","Bethlehem","Mark 15:22."],
  ["Where was Simon coming from when he was stopped?","In from the country","Out of the temple","Home from Cyrene by ship","The market","Mark 15:21."],
  ["Who forced Simon to carry the cross?","Roman soldiers","The chief priests","The crowd","Pilate himself","Mark 15:16–21; Matthew 27:32."],
  ["Cyrene, Simon's hometown, was in which part of the world?","North Africa","Northern Europe","Far East Asia","Galilee","Cyrene was a city in North Africa, in today's Libya."]],
 bart:[["Which city was Jesus leaving when Bartimaeus called out?","Jericho","Jerusalem","Nazareth","Capernaum","Mark 10:46."],
  ["What did the crowd tell Bartimaeus to do?","Be silent","Go home","Come closer","Wash in a pool","Mark 10:48."],
  ["What did Jesus ask Bartimaeus?","“What do you want Me to do for you?”","“Do you believe I am able?”","“Who sinned, this man or his parents?”","“Where is your faith?”","Mark 10:51."],
  ["What did Jesus say had healed Bartimaeus?","His faith","Mud on his eyes","Washing in a pool","A priest's blessing","Mark 10:52."],
  ["What did Bartimaeus do once he could see?","Followed Jesus along the road","Went home to his family","Went to the priests","Opened a shop","Mark 10:52."]],
 joseph:[["What was Joseph's trade?","Carpenter","Fisherman","Tax collector","Shepherd","Matthew 13:55."],
  ["Why did Joseph and Mary travel to Bethlehem?","A census ordered by Caesar Augustus","To visit Elizabeth","To celebrate Passover","To escape Herod","Luke 2:1–4."],
  ["What name did the angel tell Joseph to give the baby?","Jesus","Immanuel","John","David","Matthew 1:21."],
  ["Why was the baby to be named Jesus?","Because He would save His people from their sins","After Joseph's father","Because the Magi chose it","Because He was born at Passover","Matthew 1:21."],
  ["How old was Jesus when Joseph and Mary found Him in the temple?","Twelve","Thirty","Eight days","Two","Luke 2:42."]],
 matthew:[["Who complained when Jesus ate at Matthew's house?","The Pharisees","The Romans","Matthew's family","John the Baptist","Matthew 9:11."],
  ["What did Jesus say when asked why He ate with sinners?","“It is not the healthy who need a doctor, but the sick”","“Love your enemies”","“Give to Caesar what is Caesar's”","“Let the dead bury their own dead”","Matthew 9:12."],
  ["Which Gospel has long been credited to Matthew?","The Gospel of Matthew, the first in the New Testament","Luke","John","Acts","The church has credited the first Gospel to Matthew since early times."],
  ["Matthew's Gospel keeps showing Jesus fulfilling what?","The Old Testament Scriptures","Roman law","Greek philosophy","Pharisee traditions","For example Matthew 1:22–23; 2:15; 4:14."],
  ["How many disciples did Jesus choose, Matthew included?","Twelve","Seventy","Seven","Three","Matthew 10:1–4."]],
 thomas:[["How long after Easter did Jesus appear with Thomas present?","Eight days later","The same evening","Forty days later","A year later","John 20:26."],
  ["After Thomas believed, what did Jesus say?","“Blessed are those who have not seen and yet have believed”","“Go and sin no more”","“Feed My sheep”","“Your faith has healed you”","John 20:29."],
  ["Why did Thomas say, “Let us also go, so that we may die with Him”?","Jesus was going back to Judea, where people had tried to stone Him","They were sailing into a storm","Herod had arrested John","They were heading into the desert","John 11:7–16."],
  ["Where was Thomas when Jesus first appeared to the disciples?","He wasn't with them","Fishing in Galilee","In prison","Asleep in the room","John 20:24."],
  ["How many disciples went fishing together after the resurrection, Thomas included?","Seven","Twelve","Three","Two","John 21:2 names five and adds two others."]],
 nico:[["Which group did Nicodemus belong to?","The Pharisees","The Sadducees","The tax collectors","The Zealots","John 3:1."],
  ["What did Jesus call Nicodemus?","Israel's teacher","A son of thunder","A rock","The beloved disciple","John 3:10."],
  ["Which famous verse comes from Jesus' talk with Nicodemus?","John 3:16","Psalm 23:1","Genesis 1:1","Romans 8:28","John 3:16."],
  ["What Old Testament event did Jesus compare to His being lifted up?","Moses lifting up the snake in the wilderness","Noah building the ark","David fighting Goliath","Jonah in the fish","John 3:14."],
  ["About how much myrrh and aloes did Nicodemus bring for Jesus' burial?","About seventy-five pounds","A small jar","Five pounds","A single flask","John 19:39."]],
 magi:[["What three gifts did the Magi bring?","Gold, frankincense and myrrh","Gold, silver and bronze","Bread, wine and oil","Lambs, doves and grain","Matthew 2:11."],
  ["Which town did the chief priests say the Messiah would be born in?","Bethlehem","Nazareth","Jerusalem","Capernaum","Matthew 2:5."],
  ["How did the Magi feel when they saw the star again?","They rejoiced with great delight","Afraid","Confused","Tired","Matthew 2:10."],
  ["What did the Magi do when they saw the child?","Bowed down and worshiped Him","Asked Him questions","Took Him to Herod","Crowned Him","Matthew 2:11."],
  ["How did the Magi go home?","By another route","Back through Jerusalem","With Joseph's family","By ship","Matthew 2:12."]],
 jbapt:[["What did John the Baptist wear?","Camel's hair with a leather belt","Fine linen","A purple robe","Sheep's wool","Matthew 3:4."],
  ["Who were John's parents?","Zechariah and Elizabeth","Joseph and Mary","Simeon and Anna","Abraham and Sarah","Luke 1:5–13."],
  ["What did John say when Jesus came to be baptized?","“I need to be baptized by You”","“Who sent You?”","“Go to the priests first”","“Bring an offering”","Matthew 3:14."],
  ["What did the voice from heaven say at Jesus' baptism?","“This is My beloved Son, in whom I am well pleased!”","“Go and preach”","“Prepare the way”","“Follow Him”","Matthew 3:17."],
  ["Which river did John baptize in?","The Jordan","The Nile","The Euphrates","The Kidron","Matthew 3:6."]],
 magd:[["How many demons had gone out of Mary Magdalene?","Seven","Three","Twelve","A legion","Luke 8:2."],
  ["When did Mary Magdalene go to the tomb?","Early on the first day of the week, while it was still dark","At noon on the Sabbath","Late Friday night","A week later","John 20:1."],
  ["What did Mary Magdalene see first at the tomb?","The stone had been taken away","Jesus at the door","Soldiers on guard","The disciples waiting","John 20:1."],
  ["What did Mary call Jesus when she recognized Him?","“Rabboni!” which means Teacher","“Master Peter!”","“Son of David!”","“My King!”","John 20:16."],
  ["What did Jesus tell Mary Magdalene to do?","Go and tell His brothers","Stay at the tomb","Go to the temple","Keep it a secret","John 20:17."]],
 japost:[["What was the name of John's father?","Zebedee","Jonah","Alphaeus","Zechariah","Matthew 4:21."],
  ["Who was John's brother?","James","Andrew","Peter","Philip","Matthew 4:21."],
  ["What did James and John leave to follow Jesus?","Their boat and their father","Their tax booth","Their flocks","Their tents","Matthew 4:22."],
  ["Which three disciples went up the mountain where Jesus was transfigured?","Peter, James and John","Andrew, Philip and Thomas","Matthew, Peter and Judas","John, Thomas and Andrew","Matthew 17:1."],
  ["After the resurrection, who first said “It is the Lord!” from the boat?","The disciple whom Jesus loved","Peter","Thomas","Nathanael","John 21:7."]],
 lazarus:[["What message did Lazarus's sisters send to Jesus?","“Lord, the one You love is sick”","“Come quickly, he has died”","“Bring a doctor”","“Pray for us”","John 11:3."],
  ["After hearing Lazarus was sick, how long did Jesus stay where He was?","Two days","He left at once","A week","Forty days","John 11:6."],
  ["How was Lazarus wrapped when he came out of the tomb?","Hands and feet bound in linen strips, face wrapped in a cloth","In a purple robe","In a sheepskin","He wasn't wrapped","John 11:44."],
  ["What did Jesus say when Lazarus came out?","“Unwrap him and let him go”","“Tell no one”","“Bring him to the temple”","“Give him something to eat”","John 11:44."],
  ["Why did many people come to believe in Jesus because of Lazarus?","He had been raised from the dead","He preached a sermon","He gave away his money","He healed the sick","John 12:9–11."]],
 peter:[["What happened when Peter saw the strength of the wind?","He was afraid and began to sink","He walked faster","He swam back to the boat","The wind stopped","Matthew 14:30."],
  ["What did Peter cry out as he sank?","“Lord, save me!”","“Why did You call me?”","“Throw me a rope!”","“I knew it!”","Matthew 14:30."],
  ["What did Peter do to the high priest's servant in the garden?","Cut off his right ear with a sword","Ran away from him","Gave him money","Bowed to him","John 18:10."],
  ["What happened right after Peter's third denial?","The rooster crowed","Thunder shook the courtyard","Temple trumpets sounded","Jesus called his name","Luke 22:60."],
  ["About how many people were added to the believers after Peter's sermon at Pentecost?","About three thousand","Twelve","About five hundred","Seventy","Acts 2:41."]],
 mary:[["Which town did Mary live in when Gabriel came?","Nazareth","Bethlehem","Jerusalem","Bethany","Luke 1:26–27."],
  ["What did Mary ask Gabriel?","“How can this be, since I am a virgin?”","“Why me?”","“When will it happen?”","“Will Joseph agree?”","Luke 1:34."],
  ["Where did Mary lay baby Jesus?","In a manger","In a cradle at the inn","In the temple","In a basket by the river","Luke 2:7."],
  ["How does Mary's song of praise begin?","“My soul magnifies the Lord”","“The LORD is my shepherd”","“Holy, holy, holy”","“Glory to God in the highest”","Luke 1:46."],
  ["At the wedding in Cana, what did Mary tell Jesus?","“They have no more wine”","“The guests are hungry”","“The bride is late”","“We should leave”","John 2:3."]],
 simeon:[["Who led Simeon into the temple courts that day?","The Holy Spirit","An angel","The high priest","Joseph","Luke 2:27."],
  ["What did Simeon do when he saw baby Jesus?","Took Him in his arms and blessed God","Ran to tell the priests","Wept and left","Gave Mary a gift","Luke 2:28."],
  ["Simeon told Mary that a sword would pierce what?","Her soul","The temple veil","Herod's palace","Joseph's heart","Luke 2:35."],
  ["What was Simeon waiting for?","The consolation of Israel","A new king for Rome","The rebuilt city walls","Rain","Luke 2:25."],
  ["After seeing Jesus, what did Simeon say God could now do?","Dismiss His servant in peace","Make him a priest","Crown the Messiah","Send him home to Galilee","Luke 2:29."]],
 elizabeth:[["Who was Elizabeth's husband?","Zechariah, a priest","Joseph, a carpenter","Simeon, a prophet","Herod, a king","Luke 1:5."],
  ["Elizabeth was a descendant of whom?","Aaron","David","Moses","Solomon","Luke 1:5."],
  ["How long did Mary stay with Elizabeth?","About three months","One night","A full year","Forty days","Luke 1:56."],
  ["How did Elizabeth's neighbors react when her son was born?","They rejoiced with her","They were jealous","They didn't notice","They were afraid","Luke 1:58."],
  ["Elizabeth called Mary blessed because she did what?","Believed the Lord's word to her would be fulfilled","Married Joseph","Visited the temple","Came from Nazareth","Luke 1:45."]],
 anna:[["Who was Anna's father?","Phanuel","Zechariah","Jacob","Simeon","Luke 2:36."],
  ["How long was Anna married before she was widowed?","Seven years","Forty years","One year","Twelve years","Luke 2:36."],
  ["What does the Bible call Anna?","A prophetess","A queen","A judge","A priest","Luke 2:36."],
  ["To what age had Anna lived as a widow?","Eighty-four","Forty","Sixty","One hundred","Luke 2:37."]],
 gabriel:[["How did Gabriel describe himself to Zechariah?","One who stands in the presence of God","A prince of Persia","An angel of the sea","A messenger of Caesar","Luke 1:19."],
  ["Gabriel said Mary's Son would be called what?","The Son of the Most High","The son of a carpenter","Elijah returned","The prince of Rome","Luke 1:32."],
  ["Gabriel told Mary her Son's kingdom would do what?","Never end","Last a thousand years","Rule from Rome","Begin after her death","Luke 1:33."],
  ["What were Gabriel's first words to Mary?","“Greetings, you who are highly favored!”","“Rise and go”","“Peace be with you”","“Behold, a great sign”","Luke 1:28."]]
};
for(const id in MORE_ASK)if(PROFILES[id])PROFILES[id].ask.push(...MORE_ASK[id]);

const askItem=(id,a)=>({t:'mc',by:id,q:a[0],opts:[a[1],a[2],a[3],a[4]],ex:a[5]});
function cameoFor(level){
  const ids=Object.keys(PROFILES).filter(id=>PROFILES[id].lv.includes(level));if(!ids.length)return null;
  const id=pick(ids);return askItem(id,pick(PROFILES[id].ask));
}
function charName(id){const c=CHARS.find(x=>x.id===id);return c?c.n:id}

/* ---- Character profile page ---- */
const CH_RIGHT=["That's right!","Exactly how it happened!","You know your Bible!","Well done, friend!","You were paying attention!"];
const CH_WRONG=["Not quite. Here's how it really went.","Close, but not quite.","Easy mistake. Read the note below.","Here's what really happened."];
function askQ(it){const who=it.by;return `<div class="ask-row">${who?charFull(who,'ask','talk'):barley('ask-b','happy')}<div class="bubble ask-bubble">${who?`<span class="ask-who">${esc(charName(who))} asks</span>`:''}<div class="q">${esc(it.q)}</div><button class="say-btn" data-say="${esc(sayFor(it))}" aria-label="Read the question aloud">${SAY_ICO}</button></div></div>`}
function refOpen(ref){const m=ref.match(/^(.+) (\d+):(\d+)/);if(!m)return;const i=BOOKS.indexOf(appName(m[1]));if(i>=0)readChapter(i,+m[2],+m[3])}
function openProfile(id){
  const c=CHARS.find(x=>x.id===id),P=PROFILES[id];if(!c||!P)return;
  const old=$('#profov');if(old)old.remove();
  const ov=document.createElement('div');ov.className='overlay';ov.id='profov';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ov.remove();document.body.style.overflow='';render()};
  const n=S.cards[id]||0,lv=n?cardLv(id):0,cost=n?CARD_COST[lv]:null,up=n&&canUpgrade(c);
  const first=c.n.replace(/^The /,'').split(/[ ,]/)[0];
  const lessons=P.lv.map(l=>levelOf(l)).filter(Boolean);
  const pct=v=>(v*100).toFixed(1).replace(/\.0$/,'');
  ov.innerHTML=`<div class="lesson-top"><button class="x" id="px" aria-label="Close">${I.x}</button><span class="label" style="flex:1">Character</span></div>
  <div class="lesson-body prof">
    <div class="prof-hero r-${c.r}"><div class="prof-stage ${n&&cqTier(id)?'fr-'+cqTier(id):''}">${charFull(id,'','',!n)}</div><span class="rar">${c.r}${n?` · Level ${lv}`:' · not collected yet'}</span><h1>${esc(c.n)}</h1><p class="prof-title">${esc(P.title)}</p></div>
    <div class="panel prof-card ${up?'up':''}">${n?`<div class="row" style="justify-content:space-between"><span><b>Card level ${lv}</b> · ${n} cop${n>1?'ies':'y'} found</span><b>+${pct(cardPerk(c))}% XP</b></div>
      <button class="btn ${up?'gold':'ghost'} block" id="pCard">${up?'Level up ready!':cost?'Card details':'Max level · card details'}</button>`
      :`<p style="margin:0">Find ${esc(first)}'s card in any chest${c.event?' during the Advent event':''}. ${c.r==='legendary'?'Legendary cards are most likely in a Legendary Chest.':''}</p>`}</div>
    <p class="prof-bio">${esc(P.bio)}</p>
    ${(()=>{const t=cqTier(id),nx=FRAMES[t+1],cnt=((S.cq||{})[id]||{}).n||0,today=cqToday(id);
      return `<button class="btn ${today?'ghost':''} block" id="pQuiz">${today?`Quiz done today · back tomorrow`:`Quiz with ${esc(first)}`}</button>
      <div class="cq-prog"><span class="cq-ring fr-${t}"></span><div><b>${t?FRAMES[t].name+' frame':'No frame yet'}</b><small>${nx?`${cnt} of ${nx.n} perfect quizzes for a ${nx.name} frame`:`${cnt} perfect quizzes · highest frame!`}</small><div class="xpbar"><i style="width:${nx?Math.round((cnt-FRAMES[t].n)/(nx.n-FRAMES[t].n)*100):100}%;background:${['var(--muted)','#B87333','#9AA8B4','var(--gold)'][nx?t+1:3]}"></i></div></div></div>`})()}
    <h3 class="label">Their story</h3>
    <ol class="prof-story">${P.story.map(([l,r])=>`<li><button class="ps-step" data-ref="${esc(r)}"><b>${esc(l)}</b><span>${esc(r)} ›</span></button></li>`).join('')}</ol>
    <h3 class="label">In their words</h3>
    ${P.said?`<button class="prof-said" id="pSaid" data-ref="${esc(P.said)}"><span id="pSaidT">Loading…</span><cite>${esc(P.said)}</cite></button>`:`<p class="prof-silent">${esc(P.silent)}</p>`}
    ${P.links.length?`<h3 class="label">Connections</h3><div class="prof-links">${P.links.map(([lid,rel])=>`<button class="plink" data-id="${lid}">${charMedal(lid,'mini',!S.cards[lid])}<b>${esc(charName(lid))}</b><small>${esc(rel)}</small></button>`).join('')}</div>`:''}
    ${lessons.length?`<h3 class="label">Appears in</h3><div class="prof-lessons">${lessons.map(l=>`<span>${esc(l.title)}</span>`).join('')}</div>`:''}
  </div>`;
  $('#px').onclick=close;
  $('#pQuiz').onclick=()=>{if(cqToday(id))return toast(`You've already done today's quiz with ${first}. Come back tomorrow!`);
    ov.remove();document.body.style.overflow='';SFX.tap();cqStart(id);startLesson({review:true,cq:id,items:shuffle(P.ask).slice(0,3).map(a=>askItem(id,a))})};
  $$('.ps-step',ov).forEach(b=>b.onclick=()=>refOpen(b.dataset.ref));
  $$('.plink',ov).forEach(b=>b.onclick=()=>{SFX.tap();openProfile(b.dataset.id)});
  const pc=$('#pCard');if(pc)pc.onclick=()=>cardSheet(id);
  if(P.said){const sb=$('#pSaid');sb.onclick=()=>refOpen(P.said);
    loadBible().then(B=>{const m=P.said.match(/^(.+) (\d+):(\d+)$/);const t=B.books.find(x=>x[0]===bsbName(m[1]))[1][+m[2]-1][+m[3]-1];const el=$('#pSaidT');if(el)el.textContent=t})
      .catch(()=>{const el=$('#pSaidT');if(el)el.textContent='Tap to read it in the Bible.'})}
}

