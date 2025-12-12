// locationData.js

export const locationData = {
  name: "Pakistan",
  province: {
    khyberPakhtunkhwa: {
      name: "Khyber Pakhtunkhwa",
      division: {
        peshawar: {
          name: "Peshawar",
          district: {
            peshawar: { name: "Peshawar", tehsil: ["Peshawar City", "Peshawar Cantonment", "Chamkani", "Mathra", "Badaber", "Saddar"] },
            charsadda: { name: "Charsadda", tehsil: ["Charsadda", "Shabqadar", "Tangi", "Prang Ghar"] },
            kohat: { name: "Kohat", tehsil: ["Kohat", "Lachi", "Hangu"] },
            nowshera: { name: "Nowshera", tehsil: ["Nowshera", "Pabbi", "Jehangira"] },
            khyber: { name: "Khyber", tehsil: ["Jamrud", "Landikotal", "Mula Gori"] },
          },
        },
        mardan: {
          name: "Mardan",
          district: {
            mardan: { name: "Mardan", tehsil: ["Mardan City", "Takht Bhai", "Katlang", "Garhi Kapura"] },
            swabi: { name: "Swabi", tehsil: ["Swabi", "Topi", "Razar", "Kalu Khan"] },
          },
        },
        hazara: {
          name: "Hazara",
          district: {
            haripur: { name: "Haripur", tehsil: ["Haripur", "Ghazi", "Khanpur"] },
            abbottabad: { name: "Abbottabad", tehsil: ["Abbottabad", "Havelian", "Nathia Gali"] },
            mansehra: { name: "Mansehra", tehsil: ["Mansehra", "Balakot", "Oghi", "Baffa"] },
          },
        },
      },
    },

    punjab: {
  name: "Punjab",
  division: {
    lahore: {
      name: "Lahore",
      district: {
        lahore: {
          name: "Lahore",
          tehsil: [
            "Lahore City",
            "Lahore Cantonment",
            "Model Town",
            "Shalimar",
            "Raiwind",
            "Allama Iqbal",
            "Nishtar",
            "Saddar",
            "Wahga",
            "Ravi"
          ],
        },
        kasur: {
          name: "Kasur",
          tehsil: ["Kasur", "Kot Radha Kishan", "Chunian", "Pattoki"],
        },
        sheikhupura: {
          name: "Sheikhupura",
          tehsil: ["Sheikhupura", "Ferozewala", "Sharaqpur", "Safdarabad"],
        },
        nankana_sahib: {
          name: "Nankana Sahib",
          tehsil: ["Nankana Sahib", "Sangla Hill", "Shahkot"],
        },
      },
    },

    gujranwala: {
      name: "Gujranwala",
      district: {
        gujranwala: {
          name: "Gujranwala",
          tehsil: ["Gujranwala City", "Gujranwala Saddar", "Nowshera Virkan", "Kamoke"],
        },
        gujrat: {
          name: "Gujrat",
          tehsil: ["Gujrat", "Sarai Alamgir", "Kharian"],
        },
        hafizabad: {
          name: "Hafizabad",
          tehsil: ["Hafizabad", "Pindi Bhattian"],
        },
        mandi_bahauddin: {
          name: "Mandi Bahauddin",
          tehsil: ["Mandi Bahauddin", "Phalia", "Malakwal"],
        },
        sialkot: {
          name: "Sialkot",
          tehsil: ["Sialkot", "Daska", "Pasrur", "Sambrial"],
        },
        narowal: {
          name: "Narowal",
          tehsil: ["Narowal", "Shakargarh", "Zafarwal"],
        },
      },
    },

    faisalabad: {
      name: "Faisalabad",
      district: {
        faisalabad: {
          name: "Faisalabad",
          tehsil: ["Faisalabad City", "Faisalabad Saddar", "Chak Jhumra", "Samundri", "Tandlianwala", "Jaranwala"],
        },
        chiniot: {
          name: "Chiniot",
          tehsil: ["Chiniot", "Bhowana", "Lalian"],
        },
        jhang: {
          name: "Jhang",
          tehsil: ["Jhang", "Shorkot", "Ahmadpur Sial", "18 Hazari"],
        },
        toba_tek_singh: {
          name: "Toba Tek Singh",
          tehsil: ["Toba Tek Singh", "Gojra", "Kamalia", "Pirmahal"],
        },
      },
    },

    rawalpindi: {
      name: "Rawalpindi",
      district: {
        rawalpindi: {
          name: "Rawalpindi",
          tehsil: ["Rawalpindi", "Gujar Khan", "Kahuta", "Kotli Sattian", "Murree", "Taxila", "Kallar Syedan"],
        },
        attock: {
          name: "Attock",
          tehsil: ["Attock", "Fateh Jang", "Hassan Abdal", "Hazro", "Jand", "Pindigheb"],
        },
        chakwal: {
          name: "Chakwal",
          tehsil: ["Chakwal", "Talagang", "Lawa", "Kallar Kahar", "Choa Saidan Shah"],
        },
        jhelum: {
          name: "Jhelum",
          tehsil: ["Jhelum", "Sohawa", "Pind Dadan Khan", "Dina"],
        },
      },
    },

    sargodha: {
      name: "Sargodha",
      district: {
        sargodha: {
          name: "Sargodha",
          tehsil: ["Sargodha", "Bhalwal", "Shahpur", "Sahiwal", "Kot Momin"],
        },
        mianwali: {
          name: "Mianwali",
          tehsil: ["Mianwali", "Isa Khel", "Piplan"],
        },
        bhakkar: {
          name: "Bhakkar",
          tehsil: ["Bhakkar", "Darya Khan", "Kallur Kot", "Mankera", "Darya Khan", "Naushera", "Klurkot"],
        },
        khushab: {
          name: "Khushab",
          tehsil: ["Khushab", "Noorpur Thal", "Quaidabad", "Naushera"],
        },
      },
    },

    multan: {
      name: "Multan",
      district: {
        multan: {
          name: "Multan",
          tehsil: ["Multan City", "Multan Saddar", "Shujabad", "Jalalpur Pirwala"],
        },
        khanewal: {
          name: "Khanewal",
          tehsil: ["Khanewal", "Kabirwala", "Jahanian", "Mian Channu"],
        },
        vehari: {
          name: "Vehari",
          tehsil: ["Vehari", "Mailsi", "Burewala"],
        },
        lodhran: {
          name: "Lodhran",
          tehsil: ["Lodhran", "Kehror Pakka", "Dunyapur"],
        },
      },
    },

    bahawalpur: {
      name: "Bahawalpur",
      district: {
        bahawalpur: {
          name: "Bahawalpur",
          tehsil: ["Bahawalpur", "Hasilpur", "Yazman", "Ahmadpur East", "Khairpur Tamewali"],
        },
        bahawalnagar: {
          name: "Bahawalnagar",
          tehsil: ["Bahawalnagar", "Chishtian", "Fort Abbas", "Minchinabad", "Haroonabad"],
        },
        rahim_yar_khan: {
          name: "Rahim Yar Khan",
          tehsil: ["Rahim Yar Khan", "Sadiqabad", "Khanpur", "Liaquatpur"],
        },
      },
    },

    dera_ghazi_khan: {
      name: "Dera Ghazi Khan",
      district: {
        dera_ghazi_khan: {
          name: "Dera Ghazi Khan",
          tehsil: ["Dera Ghazi Khan", "Kot Chutta", "Taunsa", "Koh-e-Suleman"],
        },
        layyah: {
          name: "Layyah",
          tehsil: ["Layyah", "Karor Lal Esan", "Choubara"],
        },
        muzaffargarh: {
          name: "Muzaffargarh",
          tehsil: ["Muzaffargarh", "Kot Addu", "Jatoi", "Alipur"],
        },
        rajanpur: {
          name: "Rajanpur",
          tehsil: ["Rajanpur", "Jampur", "Rojhan"],
        },
      },
    },
  },
},


    sindh: {
      name: "Sindh",
      division: {
        karachi: {
          name: "Karachi",
          district: {
            karachiCentral: { name: "Karachi Central", tehsil: ["Nazimabad", "Gulberg", "Liaquatabad", "Federal B Area"] },
            karachiEast: { name: "Karachi East", tehsil: ["Gulshan-e-Iqbal", "DHA", "Gulistan-e-Johar", "Jamshed Town"] },
            karachiSouth: { name: "Karachi South", tehsil: ["Clifton", "Saddar", "Lyari", "Keamari"] },
          },
        },
      },
    },

    balochistan: {
      name: "Balochistan",
      division: {
        quetta: {
          name: "Quetta",
          district: {
            quetta: { name: "Quetta", tehsil: ["Quetta City", "Chaman", "Pishin"] },
            kandhkot: { name: "Kandhkot", tehsil: ["Kandhkot", "Sanjawi"] },
            loralai: { name: "Loralai", tehsil: ["Loralai", "Duki"] },
          },
        },
      },
    },

    islamabad: {
      name: "Islamabad",
      division: {
        islamabad: {
          name: "Islamabad Capital Territory",
          district: {
            islamabad: { name: "Islamabad", tehsil: ["Islamabad City", "Rawat", "Tarlai"] },
          },
        },
      },
    },

    gilgitBaltistan: {
      name: "Gilgit-Baltistan",
      division: {
        gilgit: {
          name: "Gilgit",
          district: {
            gilgit: { name: "Gilgit", tehsil: ["Gilgit City", "Hunza", "Gojal", "Nagar"] },
            skardu: { name: "Skardu", tehsil: ["Skardu City", "Shigar", "Khaplu"] },
          },
        },
      },
    },

    ajk: {
      name: "Azad Jammu & Kashmir",
      division: {
        muzaffarabad: {
          name: "Muzaffarabad",
          district: {
            muzaffarabad: { name: "Muzaffarabad", tehsil: ["Muzaffarabad City", "Chakothi", "Hattian Bala"] },
            mirpur: { name: "Mirpur", tehsil: ["Mirpur City", "Dadyal", "Chakswari"] },
            kotli: { name: "Kotli", tehsil: ["Kotli City", "Sehnsa", "Khuiratta"] },
          },
        },
      },
    },
  },
};
