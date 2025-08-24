import OtpInputWidget from './widgets/OtpInputWidget';

function VoiceAssistantWidget({...}) {
  // ...existing code...
  const [showOtpWidget, setShowOtpWidget] = useState(false);
  const [otpResolve, setOtpResolve] = useState(null);

  useEffect(() => {
    if (room) {
      room.registerRpcMethod('getEkycCode', async (data) => {
        let params = null;
        try {
          params = JSON.parse(data.payload);
          console.log('params rpc :', params);

          if (params.mode === 'otp') {
            // Hiện widget nhập OTP và chờ người dùng nhập
            return await new Promise((resolve) => {
              setShowOtpWidget(true);
              setOtpResolve(() => resolve);
            });
          } else {
            // Xử lý các mode khác nếu cần
            return JSON.stringify({ ekycCode: 'EKYC-123456', mode: params.mode });
          }
        } catch (error) {
          console.error('Lỗi khi xử lý yêu cầu getEkycCode:', error);
        }
      });
    }
  }, [room]);

  // Hàm xử lý khi người dùng nhập OTP xong
  const handleOtpSubmit = (otp) => {
    setShowOtpWidget(false);
    if (otpResolve) {
      otpResolve(JSON.stringify({ otp }));
      setOtpResolve(null);
    }
  };

  // ...render...
  return (
    <>
      {/* ...các UI khác... */}
      {showOtpWidget && (
        <OtpInputWidget onSubmit={handleOtpSubmit} />
      )}
      {/* ...các UI khác... */}
    </>
  );
}

export default VoiceAssistantWidget;