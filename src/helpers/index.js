import config from "../config";
import toastr from "toastr";

export const showToaster = (type = 'info', message, title = "", options) => {
    const opts = Object.assign({}, config.TOASTR_DEFAULT_OPTIONS, options);
    toastr.options = opts;
    toastr[type](message, title);
};

export const showError = (error) => {
    let message = (error.data && error.data.message) ? error.data.message : 'Something went wrong !';
    if (error.status == 400 && error?.data?.validationErrors && Array.isArray(error.data.validationErrors) && error.data.validationErrors.length) {
        message = error.data.validationErrors[0].msg || 'Something went wrong';
    }
    showToaster('error', message, 'Error');
}

export const hasPermission = (permissionsToBeCheck, permissions = []) => {
    // Check if permissionsToBeCheck is an array
    if (Array.isArray(permissionsToBeCheck)) {
        return permissionsToBeCheck.some(permission => permissions.includes(permission));
    }
    
    // If it's not an array, check it directly
    return permissions.includes(permissionsToBeCheck);
};