



 var center = ["Pakistan Mens Team", "Man Team's Captain", "Pakistan Women Team", "Women Team's Captain"];
    var course = [
      ["ODI", "Test Match", "T20"],
      ["ODI Captain", "Test Caption", "T20 Caption"],
      ["ODI", "Test Match", "T20"],
      ["ODI Captain", "Test Caption", "T20 Caption"],
    ];

    var courseImage = [
      [
        "https://sportzwiki.com/wp-content/uploads/2023/06/Pakistan-Cricket-Team-4.webp",
        "https://c.cricketpakistan.com.pk/images/posts/cover_1671607472Untitled-2.jpg",
        "https://i.dawn.com/primary/2021/10/6173a5f5d935c.jpg"
      ],
      [
        "https://i.brecorder.com/primary/2025/10/20221450315059f.webp",
        "https://propakistani.pk/wp-content/uploads/2025/09/shan.jpg",
        "https://d16f573ilcot6q.cloudfront.net/wp-content/uploads/2025/02/Salman-Ali-Agha-e1739968357971.webp"
      ],
      [
        "https://www.cricinfo360.com/wp-content/uploads/2025/01/pakistan-women_cricket-team-scaled.webp",
        "https://www.brandsynario.com/wp-content/uploads/2024/07/unequal-treatment-of-pakistan-women-cricket-team.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj42f3lg7xRBccwE8HyM-IFL9WEiO_9JhTow&s",
      ],
        [
        "https://media.assettype.com/gulfnews%2F2025-03-26%2F8b881i7q%2F202503263360249.jpg?w=480&auto=format%2Ccompress&fit=max",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Sana_Mir_Portrait.jpg/640px-Sana_Mir_Portrait.jpg",
        "https://c.cricketpakistan.com.pk/images/posts/cover_1652333488bismah.jpg",
      ],
    ];

    document.writeln("<div class='container mt-5'>");

    for (var k = 0; k < center.length; k++) {
      document.writeln(`
        <div class='row mb-4'>
          <h1 class='text-danger text-center mb-5'> ${center[k]}</h1>
      `);

      for (var l = 0; l < course[k].length; l++) {
        document.writeln(`
          <div class='col-lg-4 col-md-6 col-sm-12 mb-4'>
            <div class='card shadow-sm'>
              <img src='${courseImage[k][l]}' class='card-img-top' alt='Course Image' style='height:300px; object-fit:cover;'>
              <div class='card-body text-center'>
                <h2 class='card-title'>${course[k][l]}</h2>
                <p class="card-text">Best Team Ever</p>
                <a href='#' class='btn btn-primary'>Team</a>
              </div>
            </div>
          </div>
        `);
      }

      document.writeln("</div>"); // close row
    }

    document.writeln("</div>"); // close container