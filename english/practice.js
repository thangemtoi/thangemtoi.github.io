/* Bài luyện do Na tự soạn theo dạng thức từng kỳ thi (không sao chép đề chính thức).
   Kiểu câu: mcq {q, o[], a, why} · gap {q, a[], why} · ctest {text với [[phần|thiếu]]} · order {w[], a} */
window.PRACTICE = {
ielts: {
  listening: [
    { id:'il1', title:'Part 1 · Đăng ký khóa học', instr:'Nghe hội thoại và điền vào form. Mỗi chỗ trống KHÔNG QUÁ MỘT TỪ VÀ/HOẶC MỘT SỐ. Bài thi thật chỉ nghe một lần.', plays:1,
      script:[['W','Good morning, Riverside Language Centre. How can I help you?'],['M','Hi. I would like to sign up for the evening conversation course.'],['W','Of course. Could I have your surname, please?'],['M','Yes, it is Whitaker. That is W, H, I, T, A, K, E, R.'],['W','Thank you. The Tuesday group is already full, I am afraid, but we still have places on Thursday.'],['M','Thursday is fine.'],['W','Classes start at half past six and finish at eight.'],['M','Great. And how much is the course?'],['W','The normal fee is two hundred and ten pounds, but with your student card it comes to one hundred and eighty-five.'],['M','Do I need to bring anything?'],['W','We provide notebooks, so just bring a dictionary.']],
      qs:[
        {t:'gap',q:'Surname: ______',a:['whitaker'],why:'Người nói đánh vần W-H-I-T-A-K-E-R. Phần 1 IELTS hay kiểm tra đánh vần.'},
        {t:'gap',q:'Day of the course: ______',a:['thursday'],why:'Tuesday đã kín, còn chỗ Thursday. Bẫy: từ được nhắc đầu tiên không phải đáp án.'},
        {t:'gap',q:'Start time: ______ pm',a:['6.30','6:30','630','half past six'],why:'"Half past six" = 6.30.'},
        {t:'gap',q:'Fee with student card: £______',a:['185'],why:'Học phí thường 210, có thẻ sinh viên còn 185. Bẫy số liệu thay đổi.'},
        {t:'gap',q:'Bring a ______',a:['dictionary'],why:'Trung tâm phát vở nên chỉ cần mang từ điển.'}
      ]},
    { id:'il2', title:'Part 4 · Bài giảng về container', instr:'Nghe bài giảng và chọn đáp án đúng.', plays:1,
      script:[['M','Today I want to look at an invention that changed world trade more than almost any other: the standard shipping container. Before the nineteen fifties, goods were loaded onto ships piece by piece. A large ship could spend a week in port, and much of the cost of transport was simply the cost of labour at the docks. The idea of the container was not new, but what made the difference was standardisation. Once ports, ships, trains and lorries all agreed on the same box sizes, cargo could move from one to another without being unpacked. Loading times fell from days to hours. Interestingly, the biggest effect was not on the price of shipping itself, but on where factories could be located. Because transport became cheap and predictable, companies could produce parts in one country and assemble them in another.']],
      qs:[
        {t:'mcq',q:'Before the 1950s, much of the cost of shipping came from',o:['fuel for ships','workers loading cargo','taxes at ports'],a:1,why:'"Much of the cost of transport was simply the cost of labour at the docks."'},
        {t:'mcq',q:'According to the speaker, the key factor in the container\'s success was',o:['its low price','its new design','standard sizes'],a:2,why:'"What made the difference was standardisation."'},
        {t:'mcq',q:'The biggest effect of containers was on',o:['the location of factories','the speed of ships','the price of shipping'],a:0,why:'"The biggest effect was not on the price of shipping itself, but on where factories could be located."'}
      ]}
  ],
  reading: [
    { id:'ir1', title:'Academic Reading · Cities that grow their own food', instr:'Đọc bài và trả lời câu hỏi. Với TRUE/FALSE/NOT GIVEN: TRUE nếu khớp thông tin, FALSE nếu mâu thuẫn, NOT GIVEN nếu bài không nói.',
      passage:['Across the world, city governments are looking again at an old idea: producing food inside urban boundaries. Rooftop gardens, converted warehouses and small plots between apartment blocks now supply fresh vegetables to markets that were once dependent on long supply chains.','Supporters argue that urban farms cut transport emissions and give residents access to fresher produce. However, researchers at several universities have warned that the environmental benefits depend heavily on the method used. Indoor farms that rely on artificial lighting can consume large amounts of electricity, and in regions where power comes mainly from coal, their carbon footprint may exceed that of conventional farms.','The social effects are less disputed. Community gardens appear to strengthen neighbourhood ties, and schools that run growing projects report that pupils become more willing to try unfamiliar vegetables. In Singapore, which imports most of its food, the government has set a target of producing a larger share of the country\'s nutritional needs locally, and has offered car-park rooftops to commercial growers.','Critics point out that the total amount of food produced in cities remains small. A city of several million people would need an area many times its own size to feed itself. For this reason, most planners now see urban agriculture not as a replacement for rural farming but as a way to make food systems more resilient during disruptions.'],
      qs:[
        {t:'mcq',q:'Urban farms always have a lower carbon footprint than conventional farms.',o:['TRUE','FALSE','NOT GIVEN'],a:1,why:'Đoạn 2: trang trại trong nhà dùng điện than có thể có dấu chân carbon lớn hơn. "Always" mâu thuẫn.'},
        {t:'mcq',q:'Schools with growing projects report that pupils are more open to new vegetables.',o:['TRUE','FALSE','NOT GIVEN'],a:0,why:'Đoạn 3: "pupils become more willing to try unfamiliar vegetables".'},
        {t:'mcq',q:'Singapore has stopped importing vegetables.',o:['TRUE','FALSE','NOT GIVEN'],a:1,why:'Bài nói Singapore nhập khẩu phần lớn lương thực, chỉ đặt mục tiêu tăng tỉ lệ tự sản xuất.'},
        {t:'mcq',q:'Rooftop farms in Singapore are more profitable than those in Europe.',o:['TRUE','FALSE','NOT GIVEN'],a:2,why:'Bài không so sánh lợi nhuận với châu Âu.'},
        {t:'mcq',q:'What do most planners now believe about urban agriculture?',o:['It can replace rural farming.','It helps food systems cope with disruption.','It should be limited to schools.','It is too expensive to expand.'],a:1,why:'Đoạn 4: "a way to make food systems more resilient during disruptions".'},
        {t:'gap',q:'Indoor farms that use artificial ______ can use a lot of electricity. (ONE WORD)',a:['lighting'],why:'Đoạn 2: "rely on artificial lighting".'},
        {t:'gap',q:'Singapore has offered ______ rooftops to commercial growers. (TWO WORDS)',a:['car-park','car park','carpark'],why:'Đoạn 3: "car-park rooftops".'}
      ]}
  ],
  writing: [
    { id:'iw1', title:'Writing Task 1 (Academic) · Biểu đồ phương tiện đi làm', minutes:20, minWords:150,
      prompt:'The chart below shows the main way people commuted to work in three cities in 2015 and 2025 (percentage of commuters). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chart:{cols:['2015','2025'],rows:[['City A · Public transport',38,52],['City A · Car',47,30],['City A · Bicycle',15,18],['City B · Public transport',22,25],['City B · Car',68,60],['City B · Bicycle',10,15],['City C · Public transport',55,48],['City C · Car',20,17],['City C · Bicycle',25,35]],note:'Số liệu minh họa do Na soạn.'}},
    { id:'iw2', title:'Writing Task 2 · Discuss both views', minutes:40, minWords:250,
      prompt:'Some people believe that universities should focus on the skills that employers need. Others think universities should provide knowledge for its own sake. Discuss both views and give your own opinion.'}
  ],
  speaking: [
    { id:'is1', title:'Part 1 · Introduction', prep:0, resp:240, prompt:'Trả lời lần lượt các câu hỏi, mỗi câu 2–4 câu.', items:['Where is your hometown, and what do you like about it?','Do you work or are you a student?','How do you usually spend your weekends?','Has the way you study changed in recent years?']},
    { id:'is2', title:'Part 2 · Cue card', prep:60, resp:120, prompt:'Describe a skill you learned outside school.', items:['what the skill is','who taught you or how you learned it','how long it took to learn','and explain why this skill is useful to you']},
    { id:'is3', title:'Part 3 · Discussion', prep:0, resp:270, prompt:'Thảo luận các câu hỏi mở rộng.', items:['Which skills do you think schools should teach but often do not?','Is it better to learn practical skills from family or from professionals?','How might technology change the way people learn new skills in the future?']}
  ]
},

toeic: {
  listening: [
    { id:'tl1', title:'Part 2 · Question–Response', instr:'Nghe câu hỏi và ba câu đáp (A, B, C). Chọn câu đáp phù hợp nhất. Đề thật không in câu đáp.', plays:1, perItem:true,
      qs:[
        {t:'mcq',audio:'Where should I put these boxes? A. In the storage room next to the elevator. B. Yes, I boxed them yesterday. C. About twenty dollars.',q:'Câu 1',o:['A','B','C'],a:0,why:'Câu hỏi Where cần địa điểm. B lặp âm "box" là bẫy.'},
        {t:'mcq',audio:'When is the budget report due? A. To the finance team. B. By Friday afternoon. C. It was very expensive.',q:'Câu 2',o:['A','B','C'],a:1,why:'When cần thời gian: "By Friday afternoon".'},
        {t:'mcq',audio:'Why don\'t we take a taxi to the airport? A. That\'s a good idea, it\'s raining. B. The flight was delayed. C. At terminal two.',q:'Câu 3',o:['A','B','C'],a:0,why:'"Why don\'t we…" là lời đề nghị, đáp bằng đồng ý hoặc từ chối.'},
        {t:'mcq',audio:'Has the new printer been installed yet? A. Print two copies, please. B. The technician is coming at three. C. It prints in color.',q:'Câu 4',o:['A','B','C'],a:1,why:'Trả lời gián tiếp: kỹ thuật viên 3 giờ mới đến, nghĩa là chưa lắp. Dạng này rất hay gặp ở Part 2.'}
      ]},
    { id:'tl2', title:'Part 3 · Conversation', instr:'Nghe hội thoại và trả lời 3 câu hỏi.', plays:1,
      script:[['W','Hi Marcus, it\'s Hana from the marketing team. I\'m calling about tomorrow\'s meeting with Delmont Foods.'],['M','Oh, hi Hana. Is there a problem?'],['W','Their sales director just emailed. Her flight was cancelled, so she can\'t make it at ten. She asked if we could meet on Thursday instead.'],['M','Thursday morning I\'m running a training session, but I\'m free after lunch.'],['W','Okay, I\'ll suggest two o\'clock. Could you book the large conference room for that time?'],['M','Sure, I\'ll do it right now and send everyone an updated invitation.']],
      qs:[
        {t:'mcq',q:'Why is the meeting being changed?',o:['A room is not available.','A visitor\'s flight was cancelled.','A director is ill.','A report is not ready.'],a:1,why:'"Her flight was cancelled".'},
        {t:'mcq',q:'What is the man doing on Thursday morning?',o:['Meeting a client','Travelling','Leading a training session','Preparing a budget'],a:2,why:'"Thursday morning I\'m running a training session".'},
        {t:'mcq',q:'What will the man do next?',o:['Call Delmont Foods','Reserve a room','Cancel a session','Email a report'],a:1,why:'"Could you book the large conference room… Sure, I\'ll do it right now".'}
      ]}
  ],
  reading: [
    { id:'tr1', title:'Part 5 · Incomplete Sentences', instr:'Chọn từ hoặc cụm từ phù hợp nhất để hoàn thành câu.',
      qs:[
        {t:'mcq',q:'All employees must submit their travel receipts ______ the end of the month.',o:['until','by','since','during'],a:1,why:'"By + mốc thời gian" = hạn chót. "Until" diễn tả trạng thái kéo dài.'},
        {t:'mcq',q:'The new software has made the ordering process much more ______.',o:['efficiency','efficiently','efficient','efficiencies'],a:2,why:'Sau "more" và động từ "made … (adj)" cần tính từ.'},
        {t:'mcq',q:'Ms. Tran ______ the regional office since she joined the company in 2019.',o:['manages','is managing','has managed','managed'],a:2,why:'"Since + mốc quá khứ" dùng hiện tại hoàn thành.'},
        {t:'mcq',q:'Please contact the front desk ______ you need additional towels.',o:['if','unless','although','whereas'],a:0,why:'Điều kiện: "if you need…".'},
        {t:'mcq',q:'The conference was so popular that ______ seats were left by Monday.',o:['few','little','much','any'],a:0,why:'"Seats" là danh từ đếm được số nhiều → few.'},
        {t:'mcq',q:'Applicants should have at least three years of ______ experience.',o:['relevance','relevantly','relevant','relevancy'],a:2,why:'Tính từ bổ nghĩa cho danh từ "experience".'}
      ]},
    { id:'tr2', title:'Part 6 · Text Completion', instr:'Đọc email và chọn đáp án phù hợp cho mỗi chỗ trống.',
      passage:['To: All staff','From: Facilities Office','Subject: Parking garage maintenance','Please be aware that the east parking garage will be closed from Monday, 12 May, ___(1)___ Friday, 16 May, for resurfacing work. During this period, staff may use the visitor lot on Elm Street. ___(2)___ Shuttle buses will run every fifteen minutes between the visitor lot and the main entrance. We ___(3)___ for any inconvenience and thank you for your ___(4)___.'],
      qs:[
        {t:'mcq',q:'(1)',o:['through','between','among','along'],a:0,why:'"From Monday … through Friday" = từ … đến hết.'},
        {t:'mcq',q:'(2) Chọn câu phù hợp nhất để chèn vào',o:['The garage was built ten years ago.','Please display your staff badge on the dashboard.','Our cafeteria menu will change next week.','Resurfacing is a common type of road work.'],a:1,why:'Câu này liên quan trực tiếp đến việc đỗ xe ở bãi khách trong thời gian bảo trì.'},
        {t:'mcq',q:'(3)',o:['apologize','apology','apologetic','apologizing'],a:0,why:'Sau chủ ngữ "We" cần động từ chia: apologize.'},
        {t:'mcq',q:'(4)',o:['patient','patiently','patience','patients'],a:2,why:'Sau tính từ sở hữu "your" cần danh từ: patience.'}
      ]},
    { id:'tr3', title:'Part 7 · Single Passage', instr:'Đọc thông báo và trả lời câu hỏi.',
      passage:['GREENLEAF BOOKSTORE – Author Event','Join us on Saturday, 7 June, at 4:00 P.M. for a reading by Laura Mendes, author of the award-winning travel memoir "Roads Without Maps." After the reading, Ms. Mendes will answer questions from the audience and sign copies of her book.','Seating is limited to 60 guests. Members of the Greenleaf Readers Club may reserve seats in advance by calling 555-0148. All other guests will be admitted on a first-come, first-served basis starting at 3:30 P.M.','Copies of the book will be available at a 15% discount on the day of the event.'],
      qs:[
        {t:'mcq',q:'What is the purpose of the notice?',o:['To announce a book award','To advertise an author event','To recruit new staff','To describe a travel tour'],a:1,why:'Tiêu đề và đoạn 1: buổi đọc sách của tác giả.'},
        {t:'mcq',q:'Who can reserve seats in advance?',o:['Anyone who calls the store','Club members','The first 60 guests','Ms. Mendes\'s family'],a:1,why:'"Members of the Greenleaf Readers Club may reserve seats".'},
        {t:'mcq',q:'What is indicated about the book?',o:['It will be sold at a reduced price.','It is the author\'s first novel.','It is sold out.','It was published in June.'],a:0,why:'"Available at a 15% discount" = reduced price.'}
      ]}
  ],
  writing: [
    { id:'tw1', title:'Q1–5 · Write a sentence based on a picture', minutes:8, minWords:0,
      prompt:'Viết MỘT câu cho mỗi tranh, dùng cả hai từ cho sẵn (có thể đổi dạng và thứ tự).\nTranh 1 (mô tả): Một người phụ nữ đưa tập tài liệu cho một người đàn ông ở quầy lễ tân. Từ: hand / document\nTranh 2 (mô tả): Hai đồng nghiệp đang xem màn hình máy tính trong văn phòng. Từ: look at / while'},
    { id:'tw2', title:'Q6 · Respond to a written request', minutes:10, minWords:0,
      prompt:'Read the e-mail and reply. In your e-mail, ask TWO questions and make ONE suggestion.\n\nFrom: Daniel Reyes, Office Manager\nSubject: Team lunch next month\n"Hello everyone, I am planning a team lunch for early next month to celebrate the end of our project. Please send me your ideas about where and when we should hold it."'},
    { id:'tw3', title:'Q8 · Write an opinion essay', minutes:30, minWords:300,
      prompt:'Some companies allow employees to work from home several days a week. Do you think this is a good policy? Give reasons or examples to support your opinion.'}
  ],
  speaking: [
    { id:'ts1', title:'Q1 · Read a text aloud', prep:45, resp:45, prompt:'Read the text aloud.', items:['Thank you for calling Westbrook Dental Clinic. Our office is open Monday through Friday from eight A.M. to six P.M., and on Saturdays until noon. If you would like to make, change, or cancel an appointment, please press one. For billing questions, press two. To speak with a receptionist, please stay on the line.']},
    { id:'ts2', title:'Q3 · Describe a picture', prep:45, resp:30, prompt:'Describe the picture in as much detail as you can.', items:['Tranh (mô tả): Một quán cà phê ngoài trời buổi sáng. Hai người ngồi bàn gần cửa sổ dùng máy tính xách tay; một nhân viên mặc tạp dề đang mang khay đồ uống; phía sau có xe đạp dựng cạnh hàng cây.']},
    { id:'ts3', title:'Q11 · Express an opinion', prep:45, resp:60, prompt:'Do you agree or disagree with the following statement? Give reasons or examples.', items:['"It is better for a company to hire experienced workers than to train new graduates."']}
  ]
},

toefl: {
  listening: [
    { id:'fl1', title:'Listen and Choose a Response', instr:'Nghe một câu nói và chọn câu đáp phù hợp nhất.', plays:1, perItem:true,
      qs:[
        {t:'mcq',audio:'Do you know if the library is open late tonight?',q:'Câu 1',o:['I think it closes at ten during exam week.','I returned the books yesterday.','The library has three floors.','Yes, I read it last night.'],a:0,why:'Câu hỏi về giờ mở cửa → trả lời giờ đóng cửa.'},
        {t:'mcq',audio:'I missed the lecture this morning. Could I borrow your notes?',q:'Câu 2',o:['The lecture hall is in building C.','Sure, but my handwriting is a bit messy.','I usually take the bus to campus.','No, the professor was not late.'],a:1,why:'Đồng ý cho mượn và thêm thông tin liên quan.'},
        {t:'mcq',audio:'Are you still planning to join the hiking club this semester?',q:'Câu 3',o:['The mountain is very high.','I joined it last week, actually.','Hiking boots are expensive.','The semester starts in August.'],a:1,why:'Trả lời trực tiếp về kế hoạch tham gia câu lạc bộ.'}
      ]},
    { id:'fl2', title:'Listen to an Announcement', instr:'Nghe thông báo và trả lời câu hỏi.', plays:1,
      script:[['W','Attention, students. Because of maintenance work on the heating system, the science building will be closed this Friday. All laboratory sessions scheduled for Friday will move to the following Monday at the same times. Students who have a conflict on Monday should email their lab instructor by Wednesday so that an alternative time can be arranged.']],
      qs:[
        {t:'mcq',q:'Why will the science building be closed?',o:['A holiday','Heating maintenance','A fire drill','Exams'],a:1,why:'"Because of maintenance work on the heating system".'},
        {t:'mcq',q:'What should students with a Monday conflict do?',o:['Attend on Friday','Email their instructor by Wednesday','Go to the main office','Skip the lab'],a:1,why:'"Should email their lab instructor by Wednesday".'}
      ]},
    { id:'fl3', title:'Listen to an Academic Talk', instr:'Nghe bài giảng ngắn và trả lời câu hỏi.', plays:1,
      script:[['M','When we think of bees, we usually think of honeybees living in large hives. But most of the world\'s bee species are actually solitary. A female solitary bee builds her own small nest, often in the ground or in hollow plant stems, and she raises her young without help from other bees. Because they do not have a hive to defend, solitary bees rarely sting. Researchers have found that some solitary species are more efficient pollinators of certain crops than honeybees, partly because they carry pollen loosely on their bodies, so more of it falls onto flowers.']],
      qs:[
        {t:'mcq',q:'What is the talk mainly about?',o:['How honeybees make honey','Characteristics of solitary bees','Why bees sting','Crop diseases'],a:1,why:'Bài giảng mô tả đặc điểm của ong sống đơn độc.'},
        {t:'mcq',q:'According to the speaker, why are some solitary bees efficient pollinators?',o:['They live in larger groups.','They fly longer distances.','Pollen falls easily from their bodies onto flowers.','They visit only one type of flower.'],a:2,why:'"They carry pollen loosely on their bodies, so more of it falls onto flowers".'}
      ]}
  ],
  reading: [
    { id:'fr1', title:'Complete the Words', instr:'Điền các chữ còn thiếu để hoàn thành từ trong đoạn văn.', ctest:true,
      text:'Many cities are planting more trees to reduce heat in summer. Trees prov[[ide]] shade and rel[[ease]] water vapour, wh[[ich]] cools the a[[ir]] around them. Stu[[dies]] show that stre[[ets]] with many tr[[ees]] can be several deg[[rees]] cooler th[[an]] streets with no green space.' },
    { id:'fr2', title:'Read in Daily Life', instr:'Đọc email và trả lời câu hỏi.',
      passage:['From: Campus Housing Office','Subject: Room inspection next week','Dear residents, routine room inspections will take place on Tuesday between 9 a.m. and 3 p.m. You do not need to be present. Please make sure that walkways are clear and that no cooking appliances, such as rice cookers or hot plates, are kept in your room. Items that break housing rules will be removed and can be collected from the housing office within seven days.'],
      qs:[
        {t:'mcq',q:'What must residents do before the inspection?',o:['Be in their rooms on Tuesday','Remove cooking appliances','Visit the housing office','Clean the shared kitchen'],a:1,why:'"No cooking appliances … are kept in your room".'},
        {t:'mcq',q:'What happens to items that break the rules?',o:['They are thrown away.','They are removed and can be collected later.','Residents pay a fine.','They are given to other students.'],a:1,why:'"Will be removed and can be collected… within seven days".'}
      ]},
    { id:'fr3', title:'Read an Academic Passage', instr:'Đọc đoạn học thuật và trả lời câu hỏi.',
      passage:['Bioluminescence, the production of light by living organisms, is surprisingly common in the ocean. Scientists estimate that the majority of animals living in the deep sea can produce some form of light. The light is created by a chemical reaction in which a molecule called luciferin reacts with oxygen, usually with the help of an enzyme.','Organisms use this ability in different ways. Some deep-sea fish have glowing lures that attract prey towards their mouths. Certain small shrimp release clouds of glowing fluid to confuse predators, much as an octopus releases ink. Other animals, such as some squid, produce light on their undersides to match the faint sunlight from above, making their silhouettes harder to see from below. This last strategy, known as counter-illumination, shows that light can be used not only to be seen but also to hide.'],
      qs:[
        {t:'mcq',q:'What is the main idea of the passage?',o:['Bioluminescence is rare in the ocean.','Marine organisms produce and use light in various ways.','Luciferin is found only in squid.','Deep-sea fish cannot see light.'],a:1,why:'Đoạn 1 giới thiệu hiện tượng, đoạn 2 nêu các cách sử dụng.'},
        {t:'mcq',q:'The word "confuse" in paragraph 2 is closest in meaning to',o:['attract','feed','mislead','warn'],a:2,why:'Làm kẻ săn mồi bối rối = mislead.'},
        {t:'mcq',q:'According to the passage, counter-illumination helps animals',o:['attract mates','find food','avoid being seen from below','communicate with others'],a:2,why:'"Making their silhouettes harder to see from below".'}
      ]}
  ],
  writing: [
    { id:'fw0', title:'Build a Sentence', minutes:4, minWords:0, build:true,
      items:[
        {w:['the','report','by','Friday','submit','please'],a:'please submit the report by friday',ctx:'Professor: The deadline is close.'},
        {w:['you','where','did','the','find','book'],a:'where did you find the book',ctx:'Student: I finally got the textbook.'},
        {w:['has','been','the','meeting','postponed'],a:'the meeting has been postponed',ctx:'Advisor: There is a change to our schedule.'},
        {w:['I','to','would','like','join','the','study','group'],a:'i would like to join the study group',ctx:'Classmate: We meet every Thursday.'}
      ]},
    { id:'fw1', title:'Write an Email', minutes:7, minWords:0,
      prompt:'You recently joined a university volunteer program, but you have a scheduling problem with your first shift. Write an email to the program coordinator. In your email:\n• explain the problem\n• suggest a solution\n• ask a question about the program'},
    { id:'fw2', title:'Write for an Academic Discussion', minutes:10, minWords:100,
      prompt:'Professor Lee: This week we are discussing how cities can reduce traffic. Some people think public transport should be free to encourage more people to use it. What is your view? Why?\n\nMinh: Free buses would help students and low-income workers, and fewer cars would mean cleaner air.\n\nSofia: Making transport free could reduce funding for improvements. I think better service matters more than price.'}
  ],
  speaking: [
    { id:'fs1', title:'Listen and Repeat', prep:0, resp:12, repeat:true, prompt:'Nghe từng câu và nhắc lại chính xác. Máy chấm độ khớp từ ngay sau khi bạn nói (cần trình duyệt Chrome để nhận giọng nói; nếu không có, hãy gõ lại câu bạn nghe).',
      items:['Welcome to the campus museum.','Please keep your bags in the lockers near the entrance.','The art collection is on the second floor.','Guided tours begin every hour from ten o\'clock.','Photography without flash is allowed in most galleries.']},
    { id:'fs2', title:'Take an Interview', prep:0, resp:45, prompt:'Trả lời từng câu phỏng vấn, khoảng 45 giây mỗi câu.',
      items:['Tell me about a class you enjoyed and why.','How do you usually prepare for an important exam?','Some people prefer to study alone, others in groups. Which do you prefer, and why?','What change would most improve student life at your university?']}
  ]
},

vstep: {
  listening: [
    { id:'vl1', title:'Part 1 · Thông báo ngắn', instr:'Nghe các thông báo ngắn, mỗi thông báo một câu hỏi.', plays:1, perItem:true,
      qs:[
        {t:'mcq',audio:'Attention passengers. The train to Da Nang, scheduled to depart at nine fifteen, will now leave from platform four instead of platform two.',q:'What has changed?',o:['The departure time','The platform','The destination','The ticket price'],a:1,why:'Sân ga đổi từ 2 sang 4; giờ khởi hành không đổi.'},
        {t:'mcq',audio:'Good afternoon, shoppers. Our store will close in thirty minutes. Please bring your items to the checkout on the ground floor.',q:'What should shoppers do?',o:['Leave immediately','Go to the checkout','Visit the second floor','Ask for a discount'],a:1,why:'"Please bring your items to the checkout".'},
        {t:'mcq',audio:'This is a reminder that the library will be closed on Saturday for a staff training day. Books due on Saturday can be returned on Monday without a late fee.',q:'Why will the library be closed?',o:['A public holiday','Repairs','Staff training','A book fair'],a:2,why:'"Closed on Saturday for a staff training day".'}
      ]},
    { id:'vl2', title:'Part 2 · Hội thoại', instr:'Nghe hội thoại và trả lời 3 câu hỏi.', plays:1,
      script:[['W','Hi Nam, are you going to the career fair on Thursday?'],['M','I want to, but I have a class until two. What time does it finish?'],['W','It runs until five, so you would still have three hours. Most of the technology companies are on the second floor.'],['M','Great. Do I need to bring my CV?'],['W','Yes, bring a few printed copies. Some companies also interview students on the spot.'],['M','Then I had better print them tonight. Thanks, Lan.']],
      qs:[
        {t:'mcq',q:'Why might Nam be late for the career fair?',o:['He has a class.','He has a job interview.','He lives far away.','He forgot the date.'],a:0,why:'"I have a class until two".'},
        {t:'mcq',q:'Where are the technology companies?',o:['On the ground floor','On the second floor','In another building','Online'],a:1,why:'"Most of the technology companies are on the second floor".'},
        {t:'mcq',q:'What will Nam do tonight?',o:['Prepare for an interview','Print copies of his CV','Call a company','Study for a test'],a:1,why:'"I had better print them tonight".'}
      ]},
    { id:'vl3', title:'Part 3 · Bài giảng', instr:'Nghe bài giảng và trả lời câu hỏi.', plays:1,
      script:[['W','Good morning. Today\'s topic is sleep and learning. Many students believe that staying up late to study is a good strategy before an exam. However, research suggests the opposite. During deep sleep, the brain replays and strengthens information learned during the day. Students who sleep well after studying tend to remember more than those who study for the same time but sleep less. A short nap of around twenty minutes can also improve concentration in the afternoon. So, my advice is simple: plan your revision so that you finish early and protect your sleep.']],
      qs:[
        {t:'mcq',q:'What is the speaker\'s main point?',o:['Students should study at night.','Sleep helps students remember what they learn.','Naps are harmful.','Exams should start later.'],a:1,why:'Ý chính: giấc ngủ củng cố trí nhớ.'},
        {t:'mcq',q:'What happens during deep sleep, according to the speaker?',o:['The brain rests completely.','The brain strengthens new information.','Students dream about exams.','Concentration decreases.'],a:1,why:'"The brain replays and strengthens information".'},
        {t:'mcq',q:'How long is the recommended nap?',o:['About 10 minutes','About 20 minutes','About one hour','Two hours'],a:1,why:'"A short nap of around twenty minutes".'}
      ]}
  ],
  reading: [
    { id:'vr1', title:'Reading · Online learning in rural areas', instr:'Đọc bài và chọn đáp án đúng.',
      passage:['Over the past decade, online learning has spread rapidly in Vietnam, and it has offered new opportunities to students in rural and mountainous areas. In the past, a student in a remote district who wanted to study a foreign language often had to travel to a provincial town or rely on a small number of teachers. Today, video lessons and learning apps allow these students to practise with materials that were once available only in large cities.','However, the change has not been equal for everyone. Many households still lack a stable internet connection or a suitable device. During periods of school closure, teachers in some districts reported that only half of their students could attend online classes regularly. Some families shared one smartphone among several children, which meant that lessons had to be taken in turns.','To address these problems, several local authorities have worked with telecommunications companies to expand coverage and to provide low-cost devices. Teachers have also adapted by recording short lessons that students can download when a connection is available. Experts argue that technology alone cannot close the gap; it must be supported by trained teachers and by materials designed for students who study with limited access.'],
      qs:[
        {t:'mcq',q:'What is the passage mainly about?',o:['The history of language teaching in Vietnam','Benefits and challenges of online learning for rural students','How to choose a learning app','The cost of smartphones'],a:1,why:'Đoạn 1 nói lợi ích, đoạn 2 khó khăn, đoạn 3 giải pháp.'},
        {t:'mcq',q:'In the past, rural students who wanted to study a foreign language often',o:['studied abroad','had to travel to a town','used video lessons','had many teachers'],a:1,why:'"Had to travel to a provincial town".'},
        {t:'mcq',q:'The word "stable" in paragraph 2 is closest in meaning to',o:['fast','reliable','expensive','new'],a:1,why:'Stable connection = kết nối ổn định, đáng tin cậy.'},
        {t:'mcq',q:'Why did some children take lessons in turns?',o:['Teachers were absent.','Families shared one smartphone.','Classes were too large.','Lessons were too long.'],a:1,why:'"Some families shared one smartphone among several children".'},
        {t:'mcq',q:'The word "it" in the last sentence refers to',o:['the gap','technology','coverage','connection'],a:1,why:'"Technology alone cannot close the gap; it must be supported…" → it = technology.'},
        {t:'mcq',q:'What can be inferred about the experts\' view?',o:['Devices are the only solution.','Teacher training and suitable materials are also needed.','Online learning should stop.','Rural students learn faster online.'],a:1,why:'Câu cuối: công nghệ cần được hỗ trợ bởi giáo viên được đào tạo và học liệu phù hợp.'}
      ]}
  ],
  writing: [
    { id:'vw1', title:'Task 1 · Thư/email (≥ 120 từ)', minutes:20, minWords:120,
      prompt:'You received an email from your English-speaking friend, Alex:\n"I\'m visiting Vietnam for two weeks next summer. Which city do you think I should spend most of my time in? What can I do there, and what should I prepare before the trip?"\nWrite an email to reply to Alex. You should write at least 120 words.'},
    { id:'vw2', title:'Task 2 · Luận (≥ 250 từ)', minutes:40, minWords:250,
      prompt:'Write an essay to an educated reader on the following topic:\n"Many young people today spend a lot of time on social media. Some people think this has more disadvantages than advantages."\nTo what extent do you agree or disagree? Give reasons and relevant examples. You should write at least 250 words.'}
  ],
  speaking: [
    { id:'vs1', title:'Part 1 · Tương tác xã hội', prep:0, resp:180, prompt:'Trả lời câu hỏi về hai chủ đề.', items:['Topic 1 – Free time: What do you usually do in your free time? Do you prefer spending free time alone or with friends?','Topic 2 – Food: What kind of food do you like? Do you often cook at home? Why or why not?']},
    { id:'vs2', title:'Part 2 · Thảo luận giải pháp', prep:60, resp:180, prompt:'Situation: Your class is planning a one-day trip at the end of the semester. Three options are suggested: (1) visiting a museum in the city, (2) going to the beach, (3) doing volunteer work at a local school. Which option do you think is the best? Explain why you choose it and why you do not choose the others.', items:[]},
    { id:'vs3', title:'Part 3 · Phát triển chủ đề', prep:60, resp:240, prompt:'Topic: Reading books brings many benefits to young people.', items:['Gợi ý ý (sơ đồ): improves knowledge · develops imagination · reduces stress · your own ideas…','Câu hỏi thêm: Do you think e-books will replace printed books?','Câu hỏi thêm: How can parents encourage children to read more?']}
  ]
}
};

/* Ngân hàng câu cho thử thách mỗi ngày (ngữ pháp, kết hợp từ) */
window.DAILY_POOL = [
  {q:'The manager asked us to ______ the proposal before Friday.',o:['review','reviewing','reviewed','reviews'],a:0,why:'Ask somebody to + V nguyên mẫu.'},
  {q:'She is responsible ______ training new staff.',o:['of','for','to','with'],a:1,why:'Responsible for + V-ing.'},
  {q:'If I ______ more time, I would join the course.',o:['have','had','will have','am having'],a:1,why:'Câu điều kiện loại 2: If + quá khứ đơn.'},
  {q:'The results were ______ than we expected.',o:['good','better','best','well'],a:1,why:'So sánh hơn với than.'},
  {q:'Choose the correct collocation: ______ a decision',o:['do','make','take on','give'],a:1,why:'Make a decision (Anh–Mỹ); take a decision cũng gặp trong tiếng Anh–Anh nhưng không có trong lựa chọn.'},
  {q:'Choose the correct collocation: ______ research',o:['make','do','have','perform on'],a:1,why:'Do/conduct research.'},
  {q:'By the time we arrived, the meeting ______.',o:['already started','has already started','had already started','was starting already'],a:2,why:'Hành động xảy ra trước một mốc quá khứ: quá khứ hoàn thành.'},
  {q:'Neither the teacher nor the students ______ aware of the change.',o:['was','were','is','be'],a:1,why:'Neither…nor: động từ chia theo chủ ngữ gần nhất (students).'},
  {q:'The new policy will take ______ next month.',o:['effect','affect','effective','effectively'],a:0,why:'Take effect = có hiệu lực.'},
  {q:'He apologised ______ late.',o:['to be','for being','being','of being'],a:1,why:'Apologise for + V-ing.'},
  {q:'This is the book ______ I told you about.',o:['who','which','whose','where'],a:1,why:'Đại từ quan hệ cho vật: which/that.'},
  {q:'Hardly ______ the room when the phone rang.',o:['I had entered','had I entered','I entered','did I entered'],a:1,why:'Đảo ngữ sau Hardly: Hardly had + S + V3.'},
  {q:'Choose the word closest in meaning to "crucial":',o:['minor','essential','optional','temporary'],a:1,why:'Crucial = essential, vô cùng quan trọng.'},
  {q:'The project was completed ______ budget.',o:['under','below of','less','down'],a:0,why:'Under budget = thấp hơn ngân sách.'},
  {q:'I look forward to ______ from you.',o:['hear','hearing','heard','be hearing'],a:1,why:'Look forward to + V-ing.'},
  {q:'The number of students ______ increased this year.',o:['have','has','are','were'],a:1,why:'The number of + N số nhiều + động từ số ít.'},
  {q:'Choose the correct collocation: ______ attention to detail',o:['give','pay','make','take'],a:1,why:'Pay attention to.'},
  {q:'It is essential that every student ______ the form.',o:['submits','submit','submitted','will submit'],a:1,why:'Thể giả định sau It is essential that: V nguyên mẫu.'},
  {q:'Despite ______ tired, she finished the report.',o:['she was','being','to be','be'],a:1,why:'Despite + V-ing/danh từ.'},
  {q:'Choose the word closest in meaning to "reluctant":',o:['eager','unwilling','proud','curious'],a:1,why:'Reluctant = unwilling, miễn cưỡng.'}
];
