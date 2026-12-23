// Everything the assistant is allowed to say. It never writes its own facts.
export type Faq = { id: string; ask: string[]; answer: string };

export const UNKNOWN =
  "I don't have that in the homestay's information, so I won't guess. Please ask the owner through the enquiry form.";

export const FAQ: Faq[] = [
  { id: "prices", ask: ["How much does a room cost?", "What are your prices per night?", "What is the cheapest room?", "room rates and tariff", "How much is the cottage?", "What is the price of the Garden Room?", "Balcony Suite price"],
    answer: "The Garden Room is ₹2,400 a night, the Balcony Suite is ₹3,600 and the Family Cottage is ₹5,200. Breakfast is included in all three." },
  { id: "availability", ask: ["Is a room available on my dates?", "Do you have a room free on the 14th?", "Can I book for next weekend?", "How do I make a booking?", "I want to reserve a room"],
    answer: "I can't see the booking calendar, so I won't guess. Send your dates with the enquiry form and the owner will confirm." },
  { id: "breakfast", ask: ["Is breakfast included?", "What do you serve for breakfast?", "Do you have food?"],
    answer: "Yes, breakfast is included with every room: Goan poi, eggs the way you like them, cut fruit and filter coffee on the balcão." },
  { id: "beach", ask: ["How far is the beach?", "Can I walk to the beach?", "distance to the sea"],
    answer: "The beach is eight minutes on foot, down a lane of coconut palms to a quiet stretch of sand." },
  { id: "pets", ask: ["Are pets allowed?", "Can I bring my dog?", "Do you accept cats?"],
    answer: "Pets are welcome in the Family Cottage, which is ₹5,200 a night. For the other rooms, please ask the owner through the enquiry form." },
  { id: "checkin", ask: ["What time is check-in?", "When do we have to check out?", "check in and check out timings"],
    answer: "Check-in is from 1 PM and check-out is by 11 AM." },
  { id: "wifi", ask: ["Do you have wifi?", "Can I work from there?", "Is the internet good for video calls?"],
    answer: "Yes. The Wi-Fi handles video calls and there is a desk in every room." },
  { id: "transport", ask: ["Can you arrange a taxi?", "Can I rent a scooter?", "How do I get around?", "Do you arrange a bike or cab?"],
    answer: "We arrange scooters and taxis at the gate, at local rates, with no agents." },
  { id: "family", ask: ["Which room is best for a family?", "We are five people, do you have space?", "Can children stay?", "Room for four guests"],
    answer: "The Family Cottage sleeps up to 5, with two bedrooms and a small kitchen, for ₹5,200 a night. The Balcony Suite sleeps up to 3." },
  { id: "couple", ask: ["Which room is good for a couple?", "Room for two people", "Which room has a balcony or a view?"],
    answer: "For two, the Garden Room opens onto the mango garden (₹2,400). For a private balcony and evening breeze, choose the Balcony Suite (₹3,600)." },
  { id: "kitchen", ask: ["Is there a kitchen?", "Can we cook our own food?"],
    answer: "The Family Cottage has a small kitchen. The other two rooms don't." },
  { id: "location", ask: ["Where are you located?", "What is the address?", "Which part of Goa is it in?"],
    answer: "Coconut Lane is in South Goa. This is a demo business, so there is no real address." },
  { id: "hosts", ask: ["Who runs the homestay?", "Is there someone at the property?", "Who can help us if there is a problem?", "Who do we call if something is broken?"],
    answer: "The family lives next door, and they answer the phone." },
  { id: "contact", ask: ["How can I contact the owner?", "Can I talk to a real person?", "Give me your phone number or WhatsApp", "phone number", "email address"],
    answer: "Use the enquiry form on this page. It prepares a WhatsApp message to the owner with your dates." },
  // Common questions the site has no information on. Listing them stops a near-miss answer.
  { id: "not-listed", ask: ["Is there parking?", "Where can I park my car?", "Do you serve lunch or dinner?", "Is there a restaurant for evening meals?", "Do you have a swimming pool?", "Do the rooms have AC or air conditioning?", "Can I cancel and get a refund?", "Do you take credit cards or UPI?", "Do you pick up from the airport?", "Is alcohol or smoking allowed?", "Can you give me a discount?", "Do you have a gym or spa?", "Is there a TV or laundry?"],
    answer: UNKNOWN },
];

