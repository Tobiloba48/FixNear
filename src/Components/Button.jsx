// import React from "react"

export default function Button ({children, type, onClick, variant = "primary", size="medium", disabled = false, loading = false, fullWidth = false, className = "",}){

      const baseStyles = "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-50";

      const variants = {
        primary: "bg-orange-600 text-white hover:bg-orange-700",
        secondary:
          "border border-orange-600 bg-white text-orange-600 hover:bg-orange-50",
        danger: "bg-red-600 text-white hover:bg-red-700",
      };
      
      const sizes = {
        small: "px-3 py-2 text-sm",
        medium: "px-4 py-3 text-base",
        large: "px-6 py-4 text-lg",
      };

      const buttonClasses = [
        baseStyles,
        variants[variant] || variants.primary,
        sizes[size] || sizes.medium,
        fullWidth ? "w-full" : "",
        className, 
      ].filter(Boolean).join(" ")

      
    return (
        
        <button 
          type={type}
          onClick={onClick}
          disabled={disabled || loading}
          className={buttonClasses}
          aria-busy={loading}
          >  

          {loading && (
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"

              aria-hidden="true"
            />
          )}
          {loading ? "loading ..." : children}
        </button>
    )
}