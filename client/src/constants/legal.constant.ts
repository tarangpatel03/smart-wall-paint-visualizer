// Text of the Terms and Privacy page, approved by the owner. Update the date with any change.
export const LEGAL_UPDATED = "2 January 2027";

export const TERMS_ITEMS = [
  {
    title: "What this is.",
    body: "Tonal lets you preview paint colours and patterns on a photo of your room.",
  },
  {
    title: "Colours are a guide.",
    body: "Screens and lighting change how colours look. Test a real sample before you buy or paint.",
  },
  {
    title: "Your photos.",
    body: "Upload only photos you took or have permission to use. They stay yours. You allow us to store and process them so the app can work.",
  },
  {
    title: "Acceptable use.",
    body: "Don’t upload illegal or offensive images, or images of people without their consent. Don’t try to break or misuse the service.",
  },
  {
    title: "Your account.",
    body: "Keep your password private. We may remove content or close accounts that break these terms.",
  },
  {
    title: "No guarantee.",
    body: "The app is provided as it is. It may change or be unavailable, and we are not responsible for costs from choices made using a preview. Keep a copy of anything important.",
  },
];

export const PRIVACY_SECTIONS = [
  {
    title: "What we keep",
    items: [
      "Your name, email and password. The password is stored scrambled (hashed), not as text.",
      "Your room photos, including ones you uploaded but did not save.",
      "Your designs: selected walls, colours, patterns, preview pictures and favourites.",
      "A record of when you joined, uploaded and saved, and when you were active. Activity sessions are deleted after 90 days.",
    ],
  },
  {
    title: "Who can see it",
    items: [
      "You.",
      "The app’s administrators, who can see saved designs with your name and email.",
      "The services that run the app: Vercel (hosting), MongoDB Atlas (database) and Cloudinary (photos). Photos are reachable by anyone who has their exact web address.",
      "We don’t sell your data or show ads.",
    ],
  },
  {
    title: "On your device",
    items: [
      "One sign-in cookie, which lasts 7 days.",
      "The results of wall detection, so a photo isn’t analysed twice. Clearing your browser data removes them.",
      "Wall detection runs in your browser. Your browser downloads the detection model from Hugging Face and fonts from Google Fonts, so those services receive your IP address.",
    ],
  },
  {
    title: "Deleting",
    items: [
      "Deleting a design removes its pictures, unless a copy of it still uses them.",
    ],
  },
];
