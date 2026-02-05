import React from "react";

const StudentFormFields = ({
  refs,
  section,
  setSection,
  customSection,
  setCustomSection,
  timeSlots,
}) => (
  <>
    {/* Name */}
    <div className="flex flex-col gap-1">
      <label htmlFor="name" className="font-medium text-slate-700">
        Name
      </label>
      <input
        type="text"
        id="name"
        ref={refs.refName}
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      />
    </div>

    {/* Age */}
    <div className="flex flex-col gap-1">
      <label htmlFor="age" className="font-medium text-slate-700">
        Age
      </label>
      <input
        type="number"
        id="age"
        ref={refs.refAge}
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
        max={24}
        min={15}
      />
    </div>

    {/* Gender */}
    <div className="flex flex-col gap-1">
      <label htmlFor="gender" className="font-medium text-slate-700">
        Gender
      </label>
      <select
        id="gender"
        defaultValue=""
        ref={refs.refGender}
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      >
        <option value="" disabled>
          Select gender
        </option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>

    {/* Phone */}
    <div className="flex flex-col gap-1">
      <label htmlFor="phone" className="font-medium text-slate-700">
        Phone
      </label>
      <input
        type="tel"
        id="phone"
        ref={refs.refPhone}
        placeholder="09-XXXX-XXXX"
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      />
    </div>

    {/* Address */}
    <div className="flex flex-col gap-1">
      <label htmlFor="address" className="font-medium text-slate-700">
        Address
      </label>
      <input
        type="text"
        id="address"
        ref={refs.refAddress}
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      />
    </div>

    {/* Email */}
    <div className="flex flex-col gap-1">
      <label htmlFor="email" className="font-medium text-slate-700">
        Email
      </label>
      <input
        type="email"
        id="email"
        ref={refs.refEmail}
        placeholder="example@gmail.com"
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      />
    </div>

    {/* Course */}
    <div className="flex flex-col gap-1">
      <label htmlFor="course" className="font-medium text-slate-700">
        Course
      </label>
      <select
        id="course"
        defaultValue=""
        ref={refs.refCourse}
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      >
        <option value="" disabled>
          Select course
        </option>
        <option value="CS">Computer Science</option>
        <option value="ICT">Information Computing Technology</option>
      </select>
    </div>

    {/* Section */}
    <div className="flex flex-col gap-1">
      <label htmlFor="section" className="font-medium text-slate-700">
        Section
      </label>
      <select
        id="section"
        ref={refs.refSection}
        value={section}
        onChange={(e) => setSection(e.target.value)}
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      >
        <option value="" disabled>
          Select section
        </option>
        {timeSlots.map((slot) => (
          <option key={slot} value={slot}>
            {slot}
          </option>
        ))}
      </select>

      {section === "Other" && (
        <input
          type="text"
          placeholder="Enter custom section"
          className="border-2 p-2 rounded mt-2 focus:outline-none focus:border-blue-400 transition"
          value={customSection}
          onChange={(e) => setCustomSection(e.target.value)}
        />
      )}
    </div>

    {/* Image URL */}
    <div className="flex flex-col gap-1 md:col-span-2">
      <label htmlFor="imageUrl" className="font-medium text-slate-700">
        Image URL
      </label>
      <input
        type="text"
        id="imageUrl"
        ref={refs.refImageUrl}
        placeholder="https://example.com/image.jpg"
        className="border-2 p-2 rounded focus:outline-none focus:border-blue-400 transition"
      />
    </div>
  </>
);

export default StudentFormFields;