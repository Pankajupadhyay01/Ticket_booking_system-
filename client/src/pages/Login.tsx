import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const [name, setName] = useState("");
  const [role, setRole] = useState<"user" | "admin">("user");

  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!name.trim()) return;

    login({ name, role });

    if (role === "admin") {
      navigate("/admin/create-show");
    } else {
      navigate("/shows");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm p-6 bg-white rounded-xl shadow space-y-4">
        <h2 className="text-xl font-semibold text-center">
          Login
        </h2>

        <InputField
          label="Name"
          value={name}
          onChange={setName}
          placeholder="Enter your name"
        />

        <div className="space-y-1">
          <label className="text-sm font-medium">Role</label>
          <select
            className="w-full border rounded px-2 py-2 text-sm"
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "user" | "admin")
            }
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <Button className="w-full" onClick={handleSubmit}>
          Continue
        </Button>
      </div>
    </div>
  );
};