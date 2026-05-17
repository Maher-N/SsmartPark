/**
 * EdsButton — Smart Park EDS Button System
 *
 * Unified button component derived from the Enterprise Design System.
 * Specs (from EDS / Figma anatomy reference):
 *   • border-radius : 8px  (all variants)
 *   • font-family   : Readex Pro, Inter, sans-serif
 *   • font-weight   : 700
 *   • letter-spacing: 0.3px
 *   • Primary CTA   : min-height 56px
 *   • Secondary     : min-height 48px
 *   • Icon button   : 44 × 44px, border-radius 12px
 *
 * Variants
 * ────────
 *   primary   – Space Blue (#001081) solid fill, white label
 *   danger    – Emergency red gradient, white label
 *   success   – Neon Mint gradient, white label
 *   ghost     – #F0F2FA fill, EDS border #D1D4D4, Vibrancy Blue label
 *   outline   – White fill, EDS border #D1D4D4, Space Blue label
 */

import React from "react";

/* ── Token constants ─────────────────────────────────── */
const R = 7;                        // EDS button corner radius
const FONT = "Readex Pro, Inter, sans-serif";
const H_PRIMARY   = 56;
const H_SECONDARY = 48;

type Variant = "primary" | "danger" | "success" | "ghost" | "outline";
type Size    = "md" | "sm";

interface EdsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
}

const variantStyles: Record<Variant, React.CSSProperties> = {
  primary: {
    background: "#001081",
    color: "white",
    border: "none",
    boxShadow: "0 6px 20px rgba(0,16,129,0.28)",
  },
  danger: {
    background: "linear-gradient(135deg, #D32F2F, #B71C1C)",
    color: "white",
    border: "none",
    boxShadow: "0 6px 20px rgba(211,47,47,0.35)",
  },
  success: {
    background: "linear-gradient(135deg, #00C853, #10774A)",
    color: "white",
    border: "none",
    boxShadow: "0 6px 20px rgba(0,200,83,0.35)",
  },
  ghost: {
    background: "#F0F2FA",
    color: "#525DC1",
    border: "1.5px solid #D1D4D4",
    boxShadow: "none",
  },
  outline: {
    background: "white",
    color: "#001081",
    border: "1.5px solid #D1D4D4",
    boxShadow: "none",
  },
};

export function EdsButton({
  variant = "primary",
  size = "md",
  fullWidth = true,
  leftIcon,
  children,
  style,
  ...rest
}: EdsButtonProps) {
  const isPrimary = variant === "primary" || variant === "danger" || variant === "success";
  const minHeight = isPrimary ? H_PRIMARY : H_SECONDARY;

  return (
    <button
      type="button"
      {...rest}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        width: fullWidth ? "100%" : undefined,
        minHeight,
        borderRadius: R,
        fontFamily: FONT,
        fontSize: size === "sm" ? 13 : 15,
        fontWeight: 700,
        letterSpacing: "0.3px",
        cursor: "pointer",
        transition: "transform 0.12s ease, opacity 0.12s ease",
        padding: "0 20px",
        ...variantStyles[variant],
        ...style,
      }}
      onMouseDown={e => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
      }}
      onMouseUp={e => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
      onTouchStart={e => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
      }}
      onTouchEnd={e => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
    >
      {leftIcon && <span aria-hidden="true" style={{ display: "flex", alignItems: "center" }}>{leftIcon}</span>}
      {children}
    </button>
  );
}