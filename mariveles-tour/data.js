var APP_DATA = {
  "scenes": [
    {
      "id": "0-facade",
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
        "yaw": 0.0038108274018213706,
        "pitch": -0.004301595821640802,
        "fov": 1.092016076566893
      },
      "linkHotspots": [
        {
          "yaw": 0.11128366709600357,
          "pitch": 0.08420125594001959,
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
        "yaw": -0.016214403097809083,
        "pitch": -0.06520575206815593,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 0.06507827290434953,
          "pitch": 0.010595134312538335,
          "rotation": 0,
          "target": "2-living--dining"
        },
        {
          "yaw": 3.0439480424829632,
          "pitch": 0.11358768631616378,
          "rotation": 0,
          "target": "0-facade"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living--dining",
      "name": "LIVING & DINING",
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
        "yaw": -0.017565894407169935,
        "pitch": -0.03282266145300916,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": -0.48207997350813514,
          "pitch": 0.057718133360030066,
          "rotation": 0,
          "target": "1-front"
        },
        {
          "yaw": 2.0272755710050863,
          "pitch": 0.056357125663211605,
          "rotation": 0,
          "target": "3-kitchen"
        },
        {
          "yaw": -2.1155033087035804,
          "pitch": 0.1726004767925744,
          "rotation": 0,
          "target": "4-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-kitchen",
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
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3898140297955728
      },
      "linkHotspots": [
        {
          "yaw": 0.35892562797651095,
          "pitch": 0.12980053794325386,
          "rotation": 0,
          "target": "2-living--dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-living",
      "name": "LIVING",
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
          "yaw": 2.802242273786039,
          "pitch": 0.07157149642409166,
          "rotation": 0,
          "target": "7-room-1"
        },
        {
          "yaw": 0.6235770060408399,
          "pitch": 0.14585381871324365,
          "rotation": 0,
          "target": "10-room-2"
        },
        {
          "yaw": 0.13894639588736624,
          "pitch": 0.11837172097951054,
          "rotation": 0,
          "target": "5-dry-area"
        },
        {
          "yaw": -0.6151032634885443,
          "pitch": 0.1432310614486525,
          "rotation": 0,
          "target": "9-room-3"
        },
        {
          "yaw": -2.217258672624359,
          "pitch": 0.11636988935112313,
          "rotation": 0,
          "target": "2-living--dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-dry-area",
      "name": "DRY AREA",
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
          "yaw": 2.777433465374319,
          "pitch": 0.19987072195637268,
          "rotation": 0,
          "target": "6-wet-area"
        },
        {
          "yaw": 1.7683588916278827,
          "pitch": 0.26404219784320837,
          "rotation": 0,
          "target": "4-living"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.07750047970383633,
          "pitch": 0.07472409419385784,
          "title": "Title",
          "text": "Text"
        }
      ]
    },
    {
      "id": "6-wet-area",
      "name": "WET AREA",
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
          "yaw": -2.4373365967248457,
          "pitch": 0.3182341987558637,
          "rotation": 0,
          "target": "5-dry-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-room-1",
      "name": "ROOM 1",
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
          "yaw": -1.9088697569883628,
          "pitch": 0.0765765702048693,
          "rotation": 0,
          "target": "8-walkin-closet--bathrroom"
        },
        {
          "yaw": -2.481384885189657,
          "pitch": 0.04342446948745504,
          "rotation": 0,
          "target": "4-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-walkin-closet--bathrroom",
      "name": "WALKIN CLOSET & BATHRROOM",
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
          "yaw": -0.12136992689608839,
          "pitch": 0.25661565173674816,
          "rotation": 0,
          "target": "7-room-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-room-3",
      "name": "ROOM 3",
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
          "yaw": 2.854107203503971,
          "pitch": -0.0050132704024932195,
          "rotation": 0,
          "target": "4-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-room-2",
      "name": "ROOM 2",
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
          "yaw": 0.058331901656202945,
          "pitch": 0.033326922122629554,
          "rotation": 0,
          "target": "4-living"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Mariveles Bungalow",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
