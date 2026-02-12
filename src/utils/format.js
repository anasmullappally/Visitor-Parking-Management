export const normalizePlateNumber = (plateNumber) => {
    if (!plateNumber) return "";
    return plateNumber.trim().toUpperCase();
};
