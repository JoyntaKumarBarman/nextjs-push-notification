// export const GET = (req: Request, res: Response) => {
//     try {
//         const token = 'dw6svwuGMJHIdil3zig_b7:APA91bF_iqNNsvlu2qMjDUo5H6C2Q68Q54HC4AcCIEx1TGYSO10SJR-u1cB1JMAHTRP4R1tSjyBk76CtvwnWvI-_xFFgcJIiRpCMiZvlg1MAU76Enkk0UFs';
//         const title = "Test Notification title";
//         const body = "Test Notification body";
//
//         const message = {
//             token,
//             notification: {
//                 title,
//                 body,
//             },
//         };
//
//         const response = await getMessaging().send(message);
//
//         res.json({
//             success: true,
//             messageId: response,
//         });
//     } catch (error) {
//         console.error("FCM error:", error);
//
//         res.status(500).json({
//             success: false,
//             message: "Failed to send notification",
//         });
//     }
// }