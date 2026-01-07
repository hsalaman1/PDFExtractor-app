declare module 'pdf-parse' {
  interface PDFDocument {
        numpages: number;
        numrender: number;
        info: any;
        metadata: any;
        version: string;
        text: string;
  }

  interface ParseOptions {
        password?: string;
        max?: number;
        pagerender?: (pageData: any) => Promise<string>;
  }

  function parse(
        dataBuffer: Buffer,
        options?: ParseOptions
      ): Promise<PDFDocument>;

  export = parse;
}
