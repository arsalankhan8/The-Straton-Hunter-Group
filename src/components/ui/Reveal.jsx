/** Content stays visible. Motion is reserved for diagrams and user interaction. */
export function Reveal({as:Tag='div',order,ref,className,style,children,...rest}){
  return <Tag ref={ref} className={className} style={style} {...rest}>{children}</Tag>;
}
