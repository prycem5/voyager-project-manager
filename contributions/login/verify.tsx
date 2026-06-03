/*Verify.tsx*/
//database imported and required methods
import { collection, getDoc, onSnapshot, doc, DocumentReference } from "firebase/firestore";
import { db } from "../../lib/firebase"; 
import { generateAndLogEmailOTP, verifyEmailOTP } from "../actions/otp";

export const verifyCode = async (email: string, code: string): Promise<string> => {
    const result = await verifyEmailOTP(email, code);
    return result.message;
};

export const verifyEmail = async (email: string): Promise<{ success: boolean, message: string }> => {
    const docRef = doc(db, "users", email); //make a reference 

    //check if the snapshot exists in the database
    const exists = await verifyDocumentID(docRef);
    if (exists) {
        // Generate and send the OTP code if the user exists
        const otpResult = await generateAndLogEmailOTP(email);
        if (!otpResult.success) return { success: false, message: otpResult.message };
        
        return { success: true, message: "OTP sent" };
    }
    return { success: false, message: "User does not exist." };
}

export const verifyDocumentID = async (docRef: DocumentReference): Promise<boolean> => {
    const docSnapshot = await getDoc(docRef);//get a snapshot

    //check if the snapshot exists in the database
    return docSnapshot.exists();
}