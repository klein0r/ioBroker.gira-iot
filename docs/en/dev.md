![Logo](../../admin/gira-iot.png)

# ioBroker.gira-iot

## API Documentation (dev)

- [Gira IoT REST API v2 Documentation - EN](https://partner.gira.de/data3/Gira_IoT_REST_API_v2_EN.pdf)
- [Gira IoT REST API v2 Dokumentation - DE](https://partner.gira.de/data3/Gira_IoT_REST_API_v2_DE.pdf)
- [Gira IoT REST API v3 Documentation - EN](https://partner.gira.de/data3/Gira_IoT_REST_API_v3_EN.pdf)
- [Gira IoT REST API v3 Dokumentation - DE](https://partner.gira.de/data3/Gira_IoT_REST_API_v3_DE.pdf)

The adapter uses API v2 (Gira HomeServer does not support v3).

## Channel types

See ``lib/gira-types.js``

| channel type                                         | data point               | type       | M | R W E |
|------------------------------------------------------|--------------------------|------------|---|-------|
| de.gira.schema.channels.Switch                       | OnOff                    | Binary     | M | R W E |
| de.gira.schema.channels.KNX.Dimmer                   | OnOff                    | Binary     | M | R W E |
| de.gira.schema.channels.Switch                       | OnOff                    | Binary     | M | R W E |
| de.gira.schema.channels.KNX.Dimmer                   | OnOff                    | Binary     | M | R W E |
|                                                      | Shift                    | Percentage | O | - W - |
|                                                      | Brightness               | Percent    | O | R W E |
| de.gira.schema.channels.DimmerRGBW                   | OnOff                    | Binary     | M | R W E |
|                                                      | Brightness               | Percent    | O | R W E |
|                                                      | Red                      | Percent    | M | R W E |
|                                                      | Green                    | Percent    | M | R W E |
|                                                      | Blue                     | Percent    | M | R W E |
|                                                      | White                    | Percent    | O | R W E |
| de.gira.schema.channels.DimmerWhite                  | OnOff                    | Binary     | M | R W E |
|                                                      | Brightness               | Percent    | O | R W E |
|                                                      | Color-Temperature        | Float      | M | R W E |
| de.gira.schema.channels.BlindWithPos                 | Step-Up-Down             | Binary     | M | - W - |
|                                                      | Up-Down                  | Binary     | M | - W - |
|                                                      | Movement                 | Binary     | O | R - E |
|                                                      | Position                 | Percent    | O | R W E |
|                                                      | Slat-Position            | Percent    | O | R W E |
| de.gira.schema.channels.Trigger                      | Trigger                  | Binary     | M | - W E |
| de.gira.schema.channels.SceneSet                     | Execute                  | Integer    | M | - W E |
|                                                      | Teach                    | Integer    | O | - W E |
| de.gira.schema.channels.SceneControl                 | Scene                    | Integer    | M | - W - |
| de.gira.schema.channels.RoomTemperatureSwitchable    | Current                  | Float      | M | R - E |
|                                                      | Set-Point                | Float      | M | R W E |
|                                                      | OnOff                    | Binary     | O | R W E |
| de.gira.schema.channels.KNX.HeatingCoolingSwitchable | Current                  | Float      | M | R - E |
|                                                      | Set-Point                | Float      | M | R W E |
|                                                      | Mode                     | Byte       | O | - W E |
|                                                      | Status                   | Byte       | O | R - E |
|                                                      | Presence                 | Binary     | O | R W E |
|                                                      | Heating                  | Binary     | O | R - E |
|                                                      | Cooling                  | Binary     | O | R - E |
|                                                      | Heat-Cool                | Binary     | O | R W E |
|                                                      | OnOff                    | Binary     | O | R W E |
| de.gira.schema.channels.KNX.FanCoil                  | Current                  | Float      | M | R - E |
|                                                      | Set-Point                | Float      | M | R W E |
|                                                      | OnOff                    | Binary     | M | R W E |
|                                                      | Mode                     | Byte       | M | R W E |
|                                                      | Fan-Speed                | Byte       | O | R W E |
|                                                      | Vanes-UpDown-Level       | Byte       | O | R W E |
|                                                      | Vanes-UpDown-StopMove    | Binary     | O | R W E |
|                                                      | Vanes-LeftRight-Level    | Byte       | O | R W E |
|                                                      | Vanes-LeftRight-StopMove | Binary     | O | R W E |
|                                                      | Error                    | Binary     | O | R - E |
|                                                      | Error-Text               | String     | O | R - E |
| de.gira.schema.channels.AudioWithPlaylist            | Play                     | Binary     | M | R W E |
|                                                      | Volume                   | Percent    | M | R W E |
|                                                      | Mute                     | Binary     | O | R W E |
|                                                      | Previous                 | Binary     | O | - W E |
|                                                      | Next                     | Binary     | O | - W E |
|                                                      | Title                    | String     | O | R - E |
|                                                      | Album                    | String     | O | R - E |
|                                                      | Artist                   | String     | O | R - E |
|                                                      | Playlist                 | Byte       | O | R W E |
|                                                      | PreviousPlaylist         | Binary     | O | - W E |
|                                                      | NextPlaylist             | Binary     | O | - W E |
|                                                      | PlaylistName             | String     | O | R - E |
|                                                      | Shuffle                  | Binary     | O | R W E |
|                                                      | Repeat                   | Binary     | O | R W E |
| de.gira.schema.channels.Sonos.Audio                  | Play                     | Binary     | M | R W E |
|                                                      | Volume                   | Percent    | M | R W E |
|                                                      | Mute                     | Binary     | O | R W E |
|                                                      | Previous                 | Binary     | O | - W E |
|                                                      | Next                     | Binary     | O | - W E |
|                                                      | Title                    | String     | O | R - E |
|                                                      | Album                    | String     | O | R - E |
|                                                      | Artist                   | String     | O | R - E |
|                                                      | Playlist                 | Byte       | O | R W E |
|                                                      | PreviousPlaylist         | Binary     | O | - W E |
|                                                      | NextPlaylist             | Binary     | O | - W E |
|                                                      | PlaylistName             | String     | O | R - E |
|                                                      | Shuffle                  | Binary     | O | R W E |
|                                                      | Repeat                   | Binary     | O | R W E |
|                                                      | Shift-Volume             | Percentage | O | - W - |
|                                                      | Playlists                | String     | O | R W E |
|                                                      | Cover                    | String     | O | R - E |
|                                                      | ValidPlayModes           | String     | O | R - E |
|                                                      | TransportActions         | String     | O | R - E |
|                                                      | ZoneName                 | String     | O | R - E |
| de.gira.schema.channels.Camera                       | Camera                   | Binary     | M | R W E |
| de.gira.schema.channels.Link                         | Link                     | Binary     | M | R W E |
| de.gira.schema.channels.Binary                       | Binary                   | Binary     | M | R W E |
| de.gira.schema.channels.DWord                        | DWord                    | DWord      | M | R W E |
| de.gira.schema.channels.Integer                      | Integer                  | Integer    | M | R W E |
| de.gira.schema.channels.Float                        | Float                    | Float      | M | R W E |
| de.gira.schema.channels.String                       | String                   | String     | M | R W E |
| de.gira.schema.channels.Byte                         | Byte                     | Byte       | M | R W E |
| de.gira.schema.channels.Percent                      | Percent                  | Percent    | M | R W E |
| de.gira.schema.channels.Temperature                  | Temperature              | Float      | M | R W E |
| de.gira.schema.channels.Switch2                      | OnOff                    | Binary     | M | R W E |
|                                                      | Status                   | DWord      | O | R - E |
|                                                      | Lock                     | Binary     | O | R W E |
| de.gira.schema.channels.Trigger2                     | Trigger                  | Binary     | M | - W E |
|                                                      | Status                   | DWord      | O | R - E |
|                                                      | Lock                     | Binary     | O | R W E |
| de.gira.schema.channels.DimmerRGBW2                  | OnOff                    | Binary     | M | R W E |
|                                                      | Brightness               | Percent    | O | R W E |
|                                                      | Red                      | Percent    | M | R W E |
|                                                      | Green                    | Percent    | M | R W E |
|                                                      | Blue                     | Percent    | M | R W E |
|                                                      | White                    | Percent    | O | R W E |
|                                                      | RGB                      | DWord      | O | R W E |
|                                                      | RGBW                     | QWord      | O | R W E |
| de.gira.schema.channels.Blind2                       | Step-Up-Down             | Binary     | M | - W - |
|                                                      | Up-Down                  | Binary     | M | - W - |
|                                                      | Movement                 | Binary     | O | R - E |
|                                                      | Position                 | Percent    | O | R W E |
|                                                      | Slat-Position            | Percent    | O | R W E |
|                                                      | Upper-Endstop            | Binary     | O | R - E |
|                                                      | Lower-Endstop            | Binary     | O | R - E |
|                                                      | Status                   | DWord      | O | R - E |
|                                                      | Lock                     | Binary     | O | R W E |
| de.gira.schema.channels.Hue.Light                    | OnOff                    | Binary     | M | R W E |
|                                                      | Shift                    | Percentage | O | - W - |
|                                                      | Brightness               | Percent    | O | R W E |
|                                                      | ColorTemperature         | Float      | O | R W E |
|                                                      | ShiftColorTemperature    | Percentage | O | - W - |
|                                                      | RelativeBrightnessRelativeColorTemperature | DWord      | O | - W - |
|                                                      | xyY                      | QWord      | O | R W E |
|                                                      | RGB                      | DWord      | O | R W E |
| de.gira.schema.channels.AudioWithCover               | Play                     | Binary     | M | R W E |
|                                                      | Volume                   | Percent    | M | R W E |
|                                                      | Mute                     | Binary     | O | R W E |
|                                                      | Previous                 | Binary     | O | - W E |
|                                                      | Next                     | Binary     | O | - W E |
|                                                      | Title                    | String     | O | R - E |
|                                                      | Album                    | String     | O | R - E |
|                                                      | Artist                   | String     | O | R - E |
|                                                      | Playlist                 | Byte       | O | R W E |
|                                                      | PreviousPlaylist         | Binary     | O | - W E |
|                                                      | NextPlaylist             | Binary     | O | - W E |
|                                                      | PlaylistName             | String     | O | R - E |
|                                                      | Shuffle                  | Binary     | O | R W E |
|                                                      | Repeat                   | Binary     | O | R W E |
|                                                      | Cover                    | String     | O | R - E |
| de.gira.schema.channels.FunctionScene                | Execute                  | Integer    | M | - W E |
|                                                      | Teach                    | Integer    | O | - W E |
| de.gira.schema.channels.iot.Trigger                  | Trigger                  | Binary     | M | - W E |
| de.gira.schema.channels.ThresholdSetting             | Automatic                | Binary     | M | R W E |
|                                                      | Threshold                | Float      | M | R W E |
|                                                      | Sensor-Value             | Float      | O | R - E |
| de.gira.schema.channels.KNX.HeatingCoolingRelative   | Set-Point-Shift          | Float      | M | R W E |
|                                                      | Set-Point-Status         | Float      | M | R W E |
|                                                      | Current                  | Float      | M | R - E |
|                                                      | Mode                     | Byte       | O | - W E |
|                                                      | Status                   | Byte       | O | R - E |
|                                                      | Presence                 | Binary     | O | R W E |
|                                                      | Heating                  | Binary     | O | R - E |
|                                                      | Cooling                  | Binary     | O | R - E |
|                                                      | Heat-Cool                | Binary     | O | R W E |
|                                                      | OnOff                    | Binary     | O | R W E |
| de.gira.schema.channels.KNX.WeatherInformation       | Wind-Speed               | Float      | O | R - E |
|                                                      | Wind-Direction           | Float      | O | R - E |
|                                                      | Brightness               | Float      | O | R - E |
|                                                      | Day-Night                | Binary     | O | R - E |
|                                                      | Automatic-Day-Night-Operation | Binary     | O | R - E |
|                                                      | Outdoor-Temperature      | Float      | O | R - E |
|                                                      | Indoor-Temperature       | Float      | O | R - E |
|                                                      | Outdoor-Humidity         | Percent    | O | R - E |
|                                                      | Indoor-Humidity          | Percent    | O | R - E |
|                                                      | Air-Pressure             | Float      | O | R - E |
|                                                      | Rainfall                 | Binary     | O | R - E |
|                                                      | Sun-Protection           | Binary     | O | R - E |
|                                                      | Wind-Alarm               | Binary     | O | R - E |
|                                                      | Rain-Alarm               | Binary     | O | R - E |
|                                                      | Frost-Alarm              | Binary     | O | R - E |
|                                                      | Fault                    | Binary     | O | R - E |
| de.gira.schema.channels.multi.Status                 | Visu-Data                | String     | M | R W E |
| de.gira.schema.channels.Onvif.Camera                 | Json                     | String     | O | - W E |
|                                                      | Execute                  | String     | O | - W E |
|                                                      | Status                   | String     | O | R - E |
|                                                      | CameraInfo               | String     | O | R - E |
| de.gira.schema.channels.GiraOne.WeatherStationVisu (Gira One) | Wind-Speed               | Float      | O | R - E |
|                                                      | Brightness               | Float      | O | R - E |
|                                                      | Day-Night                | Binary     | O | R - E |
|                                                      | Automatic-Day-Night-Operation | Binary     | O | R - E |
|                                                      | Outdoor-Temperature      | Float      | O | R - E |
|                                                      | Rainfall                 | Binary     | O | R - E |
|                                                      | Sun-Protection-1         | Binary     | O | R - E |
|                                                      | Sun-Protection-2         | Binary     | O | R - E |
|                                                      | Sun-Protection-3         | Binary     | O | R - E |
|                                                      | Sun-Protection-4         | Binary     | O | R - E |
|                                                      | Wind-Alarm-1             | Binary     | O | R - E |
|                                                      | Wind-Alarm-2             | Binary     | O | R - E |
|                                                      | Rain-Alarm               | Binary     | O | R - E |
|                                                      | Frost-Alarm              | Binary     | O | R - E |
|                                                      | Fault                    | Binary     | O | R - E |
| de.gira.schema.channels.RA.RemoteAccess (Gira One)   | Enabled                  | Binary     | M | R W E |
|                                                      | User-Access              | Binary     | M | R W E |
|                                                      | Installer-Access         | Binary     | M | R W E |
|                                                      | Connection-State         | Binary     | O | R - E |
|                                                      | Access-State             | Binary     | O | R - E |
|                                                      | User-Access-State        | Binary     | O | R - E |
|                                                      | Installer-Access-State   | Binary     | O | R - E |
|                                                      | Error                    | Binary     | O | R - E |
|                                                      | Connection-Info          | String     | O | R - E |
|                                                      | Error-Info               | String     | O | R - E |
| de.gira.schema.channels.RestClient.BlindWithPos (Gira One) | Step-Up-Down             | Binary     | M | - W - |
|                                                      | Up-Down                  | Binary     | M | - W - |
|                                                      | Movement                 | Binary     | O | R - E |
|                                                      | Position                 | Percent    | O | R W E |
|                                                      | Slat-Position            | Percent    | O | R W E |
| de.gira.schema.channels.RestClient.KNX.Dimmer (Gira One) | OnOff                    | Binary     | M | R W E |
|                                                      | Shift                    | Percentage | O | - W - |
|                                                      | Brightness               | Percent    | O | R W E |
| de.gira.schema.channels.RestClient.Switch (Gira One) | OnOff                    | Binary     | M | R W E |
