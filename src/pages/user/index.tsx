import { ProfileProvider } from "@/profile/provider";
import { Profile } from "@/profile/ui";

export const UserPage = () => {
  return (
    <ProfileProvider>
      <Profile />
    </ProfileProvider>
  );
};
