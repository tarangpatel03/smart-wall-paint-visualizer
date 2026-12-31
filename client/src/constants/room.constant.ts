import type { RoomPhoto, RoomType } from "@/types";

// Outlines are traced by hand in each photo's own width and height.
// `cutouts` are things in front of the wall; draw them clockwise so overlaps stay cut.
export const ROOM_PHOTOS: Record<RoomType, RoomPhoto> = {
  bedroom: {
    src: "/sample-room.jpg",
    width: 1659,
    height: 2212,
    walls:
      "M0 307L1130 553L1128 600L1133 900L1160 1100L1170 1272L1111 1272V1034L0 978ZM1603 345L1659 313V568L1545 600Z",
    cutouts:
      "M0 413L256 462V946L0 932ZM1022 553H1028V955H1022ZM1014 953H1037V1000H1014Z",
  },
  living: {
    src: "/room-living.png",
    width: 640,
    height: 512,
    walls: "M79 28H640V405H81Z",
    cutouts: [
      "M152 79H220V112H290V262H220V303H152Z", // wall cabinets
      "M290 145H525V152H290Z", // shelf
      "M306 115H343V145H336V170H312V145H306Z", // trailing plant
      "M400 103H433V145H400Z", // frame
      "M449 112H499V145H449Z", // shelf decor
      "M312 182H516V299H312Z", // television
      "M146 337H527V399H146Z", // low unit
      "M232 304H243V325H259V332H264V341H223V333H232Z", // diffuser
      "M476 314H495V333H507V340H458V333H476Z", // vase
      "M606 128L640 165V300L628 320L614 345L612 376H607L606 330L580 320L565 285L550 245L570 235L567 205L590 195L585 170Z", // tree
      "M587 376H636V405H587Z", // pot
    ].join(""),
  },
  kitchen: {
    src: "/room-kitchen.png",
    width: 1200,
    height: 959,
    walls: [
      "M327 94H1095V183H552V184H456V174H327Z", // above the cabinets
      "M265 68L327 94V174H303V730H265Z", // pillar
      "M1095 0H1200V950L1095 878Z", // right
      "M10 0L80 70V860L10 902Z", // left
      "M80 287H153V303H265V318H153V476H80Z", // far room
    ].join(""),
    cutouts: [
      "M1150 200L1200 172V556L1150 545Z", // right picture
      "M21 250L75 262V478L21 482Z", // left picture
      "M19 492H40V523H19Z", // switch
      "M30 715L55 665L80 645V800L60 810L35 745Z", // plant
      "M89 359H136V430H89Z", // far picture
    ].join(""),
  },
};
