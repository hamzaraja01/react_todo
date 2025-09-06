const apiRequest = async (url='', optionObj=null, errMsg=null) => {
    try {
        const responce = await fetch(url, optionObj)
        if(!responce.ok) throw Error('Please reload the app.')
    } catch(err) {
        errMsg = err.message
    } finally {
        return errMsg
    }
}

export default apiRequest