var APP_DATA = {
  "scenes": [
    {
      "id": "0-office-1",
      "name": "OFFICE 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.8394223508192695,
          "pitch": 0.18582010397366844,
          "rotation": 0,
          "target": "14-office-2"
        },
        {
          "yaw": -2.8108253286020144,
          "pitch": 0.12958115139214677,
          "rotation": 0,
          "target": "1-front"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-front",
      "name": "FRONT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.37569562709573745,
          "pitch": 0.07736507968647288,
          "rotation": 0,
          "target": "0-office-1"
        },
        {
          "yaw": 0.2113361452532896,
          "pitch": 0.09288259686415756,
          "rotation": 0,
          "target": "13-balcony"
        },
        {
          "yaw": 2.3181631147783754,
          "pitch": 0.08106303772058965,
          "rotation": 0,
          "target": "2-facade"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-facade",
      "name": "FACADE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.006088358162944729,
        "pitch": -0.08886714282911612,
        "fov": 0.9177896181729814
      },
      "linkHotspots": [
        {
          "yaw": 0.4013354128695852,
          "pitch": 0.12071488887927373,
          "rotation": 0,
          "target": "1-front"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bathroom-2",
      "name": "BATHROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -2.0258148439254633,
        "pitch": 0.046692721965383654,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 2.053465575307613,
          "pitch": 0.14953957341883495,
          "rotation": 0,
          "target": "4-closet-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-closet-2",
      "name": "CLOSET 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.3341113918854965,
        "pitch": 0.032631475436392776,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": -0.5581510621430201,
          "pitch": 0.18413795545039058,
          "rotation": 0,
          "target": "5-bedroom-2"
        },
        {
          "yaw": -1.832073063334029,
          "pitch": 0.0758419764921534,
          "rotation": 0,
          "target": "3-bathroom-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bedroom-2",
      "name": "BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.8874821824193022,
        "pitch": 0.051035369964001376,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": -0.22656102490708818,
          "pitch": 0.15872363542506207,
          "rotation": 0,
          "target": "15-living-2"
        },
        {
          "yaw": 2.8258378019641883,
          "pitch": 0.1181118577630933,
          "rotation": 0,
          "target": "4-closet-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-common-bathroom",
      "name": "COMMON BATHROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.5875605128798487,
          "pitch": 0.30836455029217724,
          "rotation": 0,
          "target": "15-living-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-bedroom-3",
      "name": "BEDROOM 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.1759152533287356,
        "pitch": -0.018804822479136618,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 1.0960220931952875,
          "pitch": 0.06538337557090301,
          "rotation": 0,
          "target": "15-living-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-bathroom-1",
      "name": "BATHROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -2.7368091459530035,
        "pitch": 0.1314475698810078,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": -0.2732640082626574,
          "pitch": 0.26021972171407803,
          "rotation": 0,
          "target": "9-closet-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-closet-1",
      "name": "CLOSET 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.5440936216939853,
        "pitch": 0.08599634181613425,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 1.6405234782835816,
          "pitch": 0.22644427277101897,
          "rotation": 0,
          "target": "8-bathroom-1"
        },
        {
          "yaw": -0.7298004268532114,
          "pitch": 0.09966586449463222,
          "rotation": 0,
          "target": "10-bedroom-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-bedroom-1",
      "name": "BEDROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.6752450997627086,
        "pitch": -0.0134598809123041,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 0.8695706508728271,
          "pitch": 0.13324601989414298,
          "rotation": 0,
          "target": "9-closet-1"
        },
        {
          "yaw": 3.125029012425358,
          "pitch": 0.0010797705354335108,
          "rotation": 0,
          "target": "16-living-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-kitchen",
      "name": "KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.9023276378123146,
        "pitch": 0.024843219918155413,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 0.457402684633637,
          "pitch": 0.1361035775041124,
          "rotation": 0,
          "target": "12-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-dining",
      "name": "DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 2.3465388798242452,
        "pitch": 0.05875146777139406,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 1.547843674881804,
          "pitch": 0.10948517856002304,
          "rotation": 0,
          "target": "11-kitchen"
        },
        {
          "yaw": -1.9957967991557073,
          "pitch": 0.06926075637882079,
          "rotation": 0,
          "target": "13-balcony"
        },
        {
          "yaw": -0.5696753085346948,
          "pitch": 0.11297325085665477,
          "rotation": 0,
          "target": "16-living-1"
        },
        {
          "yaw": -1.033353163249199,
          "pitch": 0.029211048647507454,
          "rotation": 0,
          "target": "10-bedroom-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-balcony",
      "name": "BALCONY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.9733601035320447,
          "pitch": 0.15334328086976257,
          "rotation": 0,
          "target": "1-front"
        },
        {
          "yaw": 1.475620670653547,
          "pitch": 0.09822561395289142,
          "rotation": 0,
          "target": "12-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-office-2",
      "name": "OFFICE 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.39618731337852964,
          "pitch": 0.13687753070567155,
          "rotation": 0,
          "target": "0-office-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-living-2",
      "name": "LIVING 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.0837758040957226,
        "pitch": -0.007452085950646392,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 2.5808321338619873,
          "pitch": 0.12418844116207417,
          "rotation": 0,
          "target": "6-common-bathroom"
        },
        {
          "yaw": 2.114626359592764,
          "pitch": 0.03414344850768103,
          "rotation": 0,
          "target": "7-bedroom-3"
        },
        {
          "yaw": -1.043358215998527,
          "pitch": 0.044086843982574564,
          "rotation": 0,
          "target": "5-bedroom-2"
        },
        {
          "yaw": 0.3716320222727525,
          "pitch": 0.07650946193715669,
          "rotation": 0,
          "target": "16-living-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-living-1",
      "name": "LIVING 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.5344656684253835,
        "pitch": -0.013895226102652813,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 1.059102239194603,
          "pitch": 0.06826049529291645,
          "rotation": 0,
          "target": "15-living-2"
        },
        {
          "yaw": -1.1037617212523205,
          "pitch": 0.0850873471603073,
          "rotation": 0,
          "target": "10-bedroom-1"
        },
        {
          "yaw": 2.697320564603932,
          "pitch": 0.08018255154100373,
          "rotation": 0,
          "target": "12-dining"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
