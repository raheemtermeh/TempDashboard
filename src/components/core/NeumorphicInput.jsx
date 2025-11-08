// components/core/NeumorphicInput.jsx - (استفاده شده در ReportFilter)

const NeumorphicInput = ({ placeholder, icon: Icon, type = 'text', className = '' }) => (
    <div className={`relative ${className}`}>
        {Icon && <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400 opacity-70" />}
        <input
            type={type}
            placeholder={placeholder}
            // استایل هسته نئومورفیک: پس‌زمینه تیره، گوشه‌های گرد، سایه داخلی
            className="w-full p-3 pl-10 bg-gray-800 border-none rounded-xl text-white shadow-inner-neumorphic focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-300"
        />
    </div>
);

export default NeumorphicInput;