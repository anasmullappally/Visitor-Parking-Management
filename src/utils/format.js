export const normalizePlateNumber = (plateNumber) => {
    if (!plateNumber) return "";
    return plateNumber.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
};

