import { Mail, Phone, User } from "lucide-react";
import React from "react";

const ClientInfo = ({ client }) => {
  return (
    <div className="mb-4 bg-gray-100 border border-gray-300 p-2 rounded-md text-[11px]">
      <h4 className="font-semibold text-primary mb-1">Client Info</h4>
      <div className="flex justify-between items-center mb-0.5">
        <div className="flex gap-1 items-center font-medium">
          <User className="w-3 h-3 text-gray-500" />
          <span className="text-primary">Name</span>
        </div>
        <span className="font-semibold text-primary">{client.name}</span>
      </div>
      <div className="flex justify-between items-center mb-0.5">
        <div className="flex gap-1 items-center font-medium">
          <Phone className="w-3 h-3 text-gray-500" />
          <span className="text-primary">Phone no</span>
        </div>
        <span className="text-gray-500">{client.phone}</span>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex gap-1 items-center font-medium">
          <Mail className="w-3 h-3 text-gray-500" />
          <span className="text-primary">Email</span>
        </div>
        <span className="text-gray-500">{client.email}</span>
      </div>
    </div>
  );
};
export default ClientInfo;
